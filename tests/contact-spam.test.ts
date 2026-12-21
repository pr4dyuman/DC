import test from "node:test";
import assert from "node:assert/strict";

import {
    CONTACT_FORM_TOKEN_MAX_AGE_MS,
    createContactFormToken,
    getContactFormSecret,
    scoreContactSubmission,
    verifyContactFormToken,
    type ContactFormTokenCheck,
    type ContactSpamInput,
} from "../lib/contact-spam";
import { isTurnstileEnabled, verifyTurnstileToken } from "../lib/turnstile";
import { explainContactEmailError } from "../lib/contact-email-help";

const SECRET = "test-secret";
const NOW = Date.UTC(2026, 11, 21, 10, 0, 0);
const NONCE = "0123456789abcdef01234567";

function tokenAged(ms: number): ContactFormTokenCheck {
    return verifyContactFormToken(createContactFormToken(SECRET, NOW - ms, NONCE), SECRET, NOW);
}

function lead(overrides: Partial<ContactSpamInput> = {}): ContactSpamInput {
    return {
        fullName: "Priya Sharma",
        email: "priya@example.in",
        phone: "+91-9876501234",
        companyName: "Aarna Jewels",
        message: "Hi, we run a jewellery store in C Scheme and want more Instagram enquiries. Can you share a plan and price?",
        token: tokenAged(45_000),
        ...overrides,
    };
}

test("a signed form token checks out, and tampering or age is caught", () => {
    const token = createContactFormToken(SECRET, NOW - 10_000, NONCE);
    const check = verifyContactFormToken(token, SECRET, NOW);
    assert.equal(check.status, "valid");
    assert.equal(check.status === "valid" && check.ageMs, 10_000);

    assert.equal(verifyContactFormToken(token, "other-secret", NOW).status, "bad_signature");
    const tampered = token.slice(0, -1) + (token.endsWith("A") ? "B" : "A");
    assert.equal(verifyContactFormToken(tampered, SECRET, NOW).status, "bad_signature");
    assert.equal(verifyContactFormToken(undefined, SECRET, NOW).status, "missing");
    assert.equal(verifyContactFormToken("hello", SECRET, NOW).status, "malformed");
    assert.equal(tokenAged(CONTACT_FORM_TOKEN_MAX_AGE_MS + 1).status, "expired");
    assert.equal(tokenAged(-5 * 60_000).status, "future");
});

test("the signing key falls back to JWT_SECRET, and is empty without either", () => {
    assert.equal(getContactFormSecret({ CONTACT_FORM_SECRET: "a", JWT_SECRET: "b" }), "a");
    assert.equal(getContactFormSecret({ JWT_SECRET: "b" }), "b");
    assert.equal(getContactFormSecret({}), "");
});

test("real enquiries are not spam, including Hindi, one link, and token checks switched off", () => {
    assert.deepEqual(scoreContactSubmission(lead()), { score: 0, reasons: [], isSpam: false });
    assert.equal(scoreContactSubmission(lead({ message: "नमस्ते, हमें अपने रेस्टोरेंट के लिए सोशल मीडिया मार्केटिंग चाहिए। कृपया कॉल करें।" })).isSpam, false);
    assert.equal(scoreContactSubmission(lead({ message: "Our site is https://aarnajewels.in and we need SEO for Jaipur searches." })).isSpam, false);
    assert.equal(scoreContactSubmission(lead({ token: null })).isSpam, false);
    // Fast autofill: 3 seconds counts a little, but not enough on its own.
    assert.equal(scoreContactSubmission(lead({ token: tokenAged(3_000) })).isSpam, false);
    // Writing again a few days later is fine on its own.
    assert.equal(scoreContactSubmission(lead({ duplicateMessage: true })).isSpam, false);
    // A message about "our website" is a client, not a seller.
    assert.equal(scoreContactSubmission(lead({ message: "Our website is not ranking in Jaipur. Can you help us?" })).isSpam, false);
});

test("scripts that skip the page, or send in under 2 seconds, are spam", () => {
    for (const status of [undefined, "garbage", createContactFormToken("wrong", NOW, NONCE)]) {
        const result = scoreContactSubmission(lead({ token: verifyContactFormToken(status, SECRET, NOW) }));
        assert.equal(result.isSpam, true, String(status));
        assert.match(result.reasons[0], /without loading the contact page/);
    }
    const fast = scoreContactSubmission(lead({ token: tokenAged(800) }));
    assert.equal(fast.isSpam, true);
    assert.match(fast.reasons[0], /0\.8s after the page loaded/);
});

test("spam content is caught", () => {
    const cases: Array<[Partial<ContactSpamInput>, RegExp]> = [
        [{ message: "Best crypto investment returns, message me today for details" }, /crypto/],
        [{ message: "I noticed your website is not ranking. We can bring you more traffic, reply for a free audit." }, /Pitches services/],
        [{ message: "Visit https://a.example https://b.example https://c.example for offers" }, /3 links/],
        [{ message: "Здравствуйте, предлагаем услуги продвижения сайтов недорого" }, /foreign script/],
        [{ message: "We sell guest posts with dofollow backlinks", token: tokenAged(3_000) }, /guest posts/],
        [{ email: "bot@mailinator.com", message: "Please call me back about a plan", token: tokenAged(3_000) }, /Throwaway email/],
        [{ phone: "9999999999", message: "Please call me back about a plan", token: tokenAged(3_000) }, /Placeholder phone/],
        [{ captcha: "missing" }, /Security check did not run/],
    ];
    for (const [overrides, reason] of cases) {
        const result = scoreContactSubmission(lead(overrides));
        assert.equal(result.isSpam, true, JSON.stringify(overrides));
        assert.ok(result.reasons.some((r) => reason.test(r)), `${JSON.stringify(overrides)} → ${result.reasons.join("; ")}`);
    }
});

test("Turnstile is off until both keys are set, and never blocks when Cloudflare is down", async () => {
    const keys = { TURNSTILE_SECRET_KEY: "s", NEXT_PUBLIC_TURNSTILE_SITE_KEY: "k" };
    assert.equal(isTurnstileEnabled({}), false);
    assert.equal(isTurnstileEnabled({ TURNSTILE_SECRET_KEY: "s" }), false);
    assert.equal(isTurnstileEnabled(keys), true);

    const respond = (body: unknown, ok = true) => (async () => ({ ok, json: async () => body })) as unknown as typeof fetch;
    assert.deepEqual(await verifyTurnstileToken("t", "1.2.3.4", {}, respond({ success: false })), { status: "disabled" });
    assert.deepEqual(await verifyTurnstileToken("", "1.2.3.4", keys, respond({ success: true })), { status: "missing" });
    assert.deepEqual(await verifyTurnstileToken("t", "1.2.3.4", keys, respond({ success: true })), { status: "passed" });
    assert.deepEqual(
        await verifyTurnstileToken("t", "1.2.3.4", keys, respond({ success: false, "error-codes": ["invalid-input-response"] })),
        { status: "failed", errorCodes: ["invalid-input-response"] },
    );
    assert.deepEqual(await verifyTurnstileToken("t", "1.2.3.4", keys, respond({}, false)), { status: "unavailable" });
    const down = (async () => { throw new Error("network"); }) as unknown as typeof fetch;
    assert.deepEqual(await verifyTurnstileToken("t", "1.2.3.4", keys, down), { status: "unavailable" });
});

test("common Brevo errors come with a fix", () => {
    const cases: Array<[string, RegExp]> = [
        ["Failed to send admin notification: BREVO_API_KEY is not set in environment variables", /Add BREVO_API_KEY/],
        ['Brevo API returned 401: {"code":"unauthorized","message":"We have detected you are using an unrecognised IP address 34.1.2.3."}', /Authorised IPs/],
        ['Brevo API returned 400: {"code":"invalid_parameter","message":"Sending has been rejected because the sender you used x@y.com is not valid."}', /verify that address/],
        ['Brevo API returned 401: {"code":"unauthorized","message":"Key not found"}', /new key/],
        ['Brevo API returned 402: {"code":"not_enough_credits","message":"Not enough credits"}', /run out of emails/],
        ['Brevo API returned 403: {"code":"permission_denied","message":"Your SMTP account is not yet activated."}', /paused sending/],
        ["Brevo API returned 503: Service Unavailable", /Resend email/],
    ];
    for (const [error, fix] of cases) {
        assert.match(explainContactEmailError(error) || "", fix, error);
    }
    assert.equal(explainContactEmailError(""), null);
});

/**
 * Spam checks for the website contact form (/api/contact-dc).
 *
 * Two parts:
 * - A signed form token. The contact page asks /api/contact-dc/token for one
 *   when it loads and sends it back with the form. Scripts that post straight
 *   to the API never have one, and the token's timestamp shows how quickly
 *   the form was sent after the page loaded.
 * - A score from the message itself. A submission that reaches
 *   CONTACT_SPAM_THRESHOLD is saved as spam: it is kept (Super Admin →
 *   Contact Submissions → Spam), but no emails are sent for it.
 *
 * Nothing here blocks a person outright. A wrongly flagged lead is still in
 * the Spam list, where "Not spam" moves it back.
 */
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const CONTACT_SPAM_THRESHOLD = 3;
/** A token stays valid for a day, so a tab left open for hours still works. */
export const CONTACT_FORM_TOKEN_MAX_AGE_MS = 24 * 60 * 60 * 1000;
/** Faster than this after the page loaded, nobody typed the form. */
const TOO_FAST_MS = 2_000;
const QUICK_MS = 4_000;
const CLOCK_SKEW_MS = 60_000;
const TOKEN_VERSION = "v1";

/**
 * The key that signs form tokens. CONTACT_FORM_SECRET if set, otherwise the
 * app's JWT_SECRET, so it works without new settings. With neither, token
 * checks are switched off rather than flagging every lead.
 */
export function getContactFormSecret(env: Record<string, string | undefined> = process.env): string {
    return env.CONTACT_FORM_SECRET || env.JWT_SECRET || "";
}

function sign(secret: string, payload: string): string {
    return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createContactFormToken(
    secret: string,
    now: number = Date.now(),
    nonce: string = randomBytes(12).toString("hex"),
): string {
    const payload = `${TOKEN_VERSION}.${now.toString(36)}.${nonce}`;
    return `${payload}.${sign(secret, payload)}`;
}

export type ContactFormTokenCheck =
    | { status: "valid"; issuedAt: number; ageMs: number; nonce: string }
    | { status: "expired" | "future"; issuedAt: number; ageMs: number; nonce: string }
    | { status: "missing" | "malformed" | "bad_signature" };

export function verifyContactFormToken(
    token: unknown,
    secret: string,
    now: number = Date.now(),
): ContactFormTokenCheck {
    if (typeof token !== "string" || !token) return { status: "missing" };
    if (token.length > 200) return { status: "malformed" };

    const parts = token.split(".");
    if (parts.length !== 4 || parts[0] !== TOKEN_VERSION) return { status: "malformed" };
    const [version, issuedAtRaw, nonce, signature] = parts;
    if (!/^[0-9a-z]{1,12}$/.test(issuedAtRaw) || !/^[0-9a-f]{24}$/.test(nonce)) {
        return { status: "malformed" };
    }

    const expected = Buffer.from(sign(secret, `${version}.${issuedAtRaw}.${nonce}`));
    const given = Buffer.from(signature);
    if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
        return { status: "bad_signature" };
    }

    const issuedAt = parseInt(issuedAtRaw, 36);
    const ageMs = now - issuedAt;
    if (ageMs < -CLOCK_SKEW_MS) return { status: "future", issuedAt, ageMs, nonce };
    if (ageMs > CONTACT_FORM_TOKEN_MAX_AGE_MS) return { status: "expired", issuedAt, ageMs, nonce };
    return { status: "valid", issuedAt, ageMs: Math.max(0, ageMs), nonce };
}

export type ContactSpamInput = {
    fullName: string;
    email: string;
    phone: string;
    companyName?: string;
    message: string;
    /** null when token checks are off (no signing key). */
    token: ContactFormTokenCheck | null;
    tokenReused?: boolean;
    duplicateMessage?: boolean;
    /**
     * The captcha (when switched on) sent no token, e.g. an ad blocker stopped
     * it loading, or Cloudflare could not be reached to check it.
     */
    captcha?: "missing" | "unavailable";
};

export type ContactSpamResult = {
    score: number;
    reasons: string[];
    isSpam: boolean;
};

// Gambling, drugs, adult, crypto and loan offers: never a marketing enquiry.
const SPAM_WORDS =
    /\b(casino|betting|gambling|viagra|cialis|porn\w*|xxx|escorts?|crypto\w*|bitcoin|forex|binary options?|payday loans?|cbd oil|onlyfans)\b/i;
// People selling links to the site.
const LINK_SELLING = /\b(guest posts?|sponsored posts?|backlinks?|dofollow|domain authority|pbn)\b/i;
// People pitching their own services about this website. A client writes
// about "our website"; only a seller writes about "your website" this way.
const SELLER_PITCH =
    /\b(rank your (website|site|business)|your (website|site)(?:'s)? (is not|isn't|has (some |a few |many |several )?(errors|issues|problems)|needs (seo|a redesign)|traffic|rankings?)|(we|i) (can|will) (bring|get|drive) (you |your (website|site) )?(more )?(traffic|backlinks|rankings))\b/i;
const URL_PATTERN = /\b(?:https?:\/\/|www\.)\S+/gi;
// Cyrillic, Japanese, Chinese, Korean and Thai letters. Hindi and other
// Indian scripts are fine.
const FOREIGN_SCRIPT = /[\u0400-\u04FF\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF\u0E00-\u0E7F]/g;
const LETTERS = /\p{L}/gu;

const DISPOSABLE_EMAIL_DOMAINS = new Set([
    "mailinator.com", "yopmail.com", "yopmail.fr", "yopmail.net", "guerrillamail.com",
    "guerrillamail.net", "guerrillamail.org", "sharklasers.com", "grr.la", "10minutemail.com",
    "10minutemail.net", "temp-mail.org", "tempmail.com", "tempmail.net", "tempmailo.com",
    "throwawaymail.com", "trashmail.com", "getnada.com", "nada.email", "dispostable.com",
    "maildrop.cc", "mintemail.com", "mohmal.com", "emailondeck.com", "fakeinbox.com",
    "mailnesia.com", "mailcatch.com", "spamgourmet.com", "burnermail.io", "tempr.email",
    "discard.email", "moakt.com", "tmail.ws", "mytemp.email", "inboxkitten.com",
    "mailpoof.com", "emailfake.com", "fakemail.net", "crazymailing.com", "tempinbox.com",
]);

function isDisposableEmail(email: string): boolean {
    const domain = email.split("@")[1]?.toLowerCase().trim() || "";
    return DISPOSABLE_EMAIL_DOMAINS.has(domain);
}

function isFakePhone(phone: string): boolean {
    let digits = phone.replace(/\D/g, "");
    if (digits.length > 10 && digits.startsWith("91")) digits = digits.slice(2);
    if (digits.length > 10 && digits.startsWith("0")) digits = digits.slice(1);
    return /^(\d)\1+$/.test(digits) || ["0123456789", "1234567890", "9876543210"].includes(digits);
}

function foreignScriptShare(text: string): number {
    const letters = text.match(LETTERS)?.length || 0;
    if (!letters) return 0;
    return (text.match(FOREIGN_SCRIPT)?.length || 0) / letters;
}

function seconds(ms: number): string {
    return `${Math.round(ms / 100) / 10}s`;
}

export function scoreContactSubmission(input: ContactSpamInput): ContactSpamResult {
    const reasons: string[] = [];
    let score = 0;
    const add = (points: number, reason: string) => {
        score += points;
        reasons.push(reason);
    };

    const { token } = input;
    if (token?.status === "valid") {
        if (token.ageMs < TOO_FAST_MS) add(3, `Sent ${seconds(token.ageMs)} after the page loaded`);
        else if (token.ageMs < QUICK_MS) add(1, `Sent ${seconds(token.ageMs)} after the page loaded`);
    } else if (token?.status === "expired" || token?.status === "future") {
        add(1, "Form token out of date");
    } else if (token) {
        add(3, "Sent without loading the contact page (no valid form token)");
    }
    if (input.tokenReused) add(2, "Same form token used twice");
    if (input.duplicateMessage) add(2, "Same message sent before");
    if (input.captcha === "missing") add(3, "Security check did not run");
    else if (input.captcha === "unavailable") add(1, "Security check could not be verified");

    const text = [input.fullName, input.companyName || "", input.message].join(" \n ");
    const urls = input.message.match(URL_PATTERN)?.length || 0;
    if (urls >= 3) add(3, `${urls} links in the message`);
    else if (urls === 2) add(2, "2 links in the message");
    else if (urls === 1) add(1, "A link in the message");

    if (SPAM_WORDS.test(text)) add(3, "Gambling, crypto, adult or loan words");
    if (LINK_SELLING.test(text)) add(2, "Offers links or guest posts");
    if (SELLER_PITCH.test(text)) add(3, "Pitches services about this website");
    if (foreignScriptShare(text) > 0.3) add(3, "Written mostly in a foreign script");
    if (isDisposableEmail(input.email)) add(2, "Throwaway email address");
    if (/https?:\/\/|www\.|\d/.test(input.fullName)) add(2, "Name contains a link or digits");
    if (isFakePhone(input.phone)) add(2, "Placeholder phone number");

    return { score, reasons, isSpam: score >= CONTACT_SPAM_THRESHOLD };
}

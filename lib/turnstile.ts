/**
 * Cloudflare Turnstile, the captcha on the contact form.
 *
 * Off until both keys are set in Vercel:
 *   NEXT_PUBLIC_TURNSTILE_SITE_KEY  (shown in the page)
 *   TURNSTILE_SECRET_KEY            (server only)
 * Requiring both means a half-finished setup can never block every lead.
 * See doc/contact-form.md for how to get the keys.
 */
const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type Env = Record<string, string | undefined>;

/**
 * - failed: the token was checked and rejected; ask the visitor to retry.
 * - missing: no token at all, e.g. an ad blocker stopped the widget loading.
 *   Not rejected (it could be a real person); it counts towards spam instead.
 * - unavailable: Cloudflare could not be reached; also not rejected.
 */
export type TurnstileResult =
    | { status: "disabled" }
    | { status: "passed" }
    | { status: "failed"; errorCodes: string[] }
    | { status: "missing" }
    | { status: "unavailable" };

export function isTurnstileEnabled(env: Env = process.env): boolean {
    return Boolean(env.TURNSTILE_SECRET_KEY && env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
}

export async function verifyTurnstileToken(
    token: unknown,
    remoteIp?: string,
    env: Env = process.env,
    fetchImpl: typeof fetch = fetch,
): Promise<TurnstileResult> {
    if (!isTurnstileEnabled(env)) return { status: "disabled" };
    if (typeof token !== "string" || !token) return { status: "missing" };
    if (token.length > 2048) return { status: "failed", errorCodes: ["invalid-input-response"] };

    const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY || "", response: token });
    if (remoteIp && remoteIp !== "unknown") body.set("remoteip", remoteIp);

    try {
        const response = await fetchImpl(VERIFY_URL, {
            method: "POST",
            body,
            signal: AbortSignal.timeout(8_000),
        });
        if (!response.ok) return { status: "unavailable" };
        const data = (await response.json()) as { success?: boolean; "error-codes"?: string[] };
        return data.success
            ? { status: "passed" }
            : { status: "failed", errorCodes: Array.isArray(data["error-codes"]) ? data["error-codes"] : [] };
    } catch {
        return { status: "unavailable" };
    }
}

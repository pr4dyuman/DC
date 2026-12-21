/**
 * Turns a contact email error (as saved on the submission) into the fix, for
 * Super Admin → Contact Submissions. The patterns follow the messages that
 * lib/email.js and Brevo's API return.
 */
export function explainContactEmailError(error: string): string | null {
    const text = (error || "").toLowerCase();
    if (!text) return null;

    if (text.includes("brevo_api_key is not set")) {
        return "The Brevo API key is missing. Add BREVO_API_KEY in Vercel → Settings → Environment Variables, then redeploy.";
    }
    if (text.includes("must be set in environment variables")) {
        return "No sender address is set. Add BREVO_SENDER_EMAIL (an address verified in Brevo) in Vercel → Settings → Environment Variables, then redeploy.";
    }
    if (text.includes("unrecognised ip") || text.includes("unrecognized ip") || text.includes("authorised_ips") || text.includes("authorized ip")) {
        return "Brevo is blocking the website's servers. In Brevo, open Security → Authorised IPs and turn off blocking of unknown IP addresses (Vercel's addresses change).";
    }
    if (text.includes("sender") && (text.includes("not valid") || text.includes("invalid") || text.includes("not verified"))) {
        return "Brevo does not accept the sender address. In Brevo → Senders, Domains & Dedicated IPs, verify that address or authenticate digitalcorvids.com.";
    }
    if (text.includes(" 402") || text.includes("credit") || text.includes("quota") || text.includes("limit exceeded")) {
        return "The Brevo plan has run out of emails. The Free plan allows 300 a day, shared with the agency app's notifications; turn some of those off in Settings or upgrade Brevo.";
    }
    if (text.includes("not yet activated") || text.includes("suspended") || text.includes("blocked") || text.includes("permission_denied")) {
        return "Brevo has paused sending on this account. Check the notice in Brevo, or ask Brevo support to reactivate it.";
    }
    if (text.includes(" 401") || text.includes("key not found") || text.includes("unauthorized")) {
        return "Brevo rejected the API key. Create a new key in Brevo → SMTP & API → API keys, put it in BREVO_API_KEY in Vercel and redeploy.";
    }
    if (text.includes("timeout") || text.includes("fetch failed") || /returned 5\d\d/.test(text)) {
        return "Brevo did not answer in time. This is usually temporary: use \"Resend email\" on the submission.";
    }
    return null;
}

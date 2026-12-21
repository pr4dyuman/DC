# Contact form: leads, spam and email

Written 21 December 2026, after 61 of 70 submissions turned out to be junk
and the lead emails were failing.

## Where leads go

1. The form on /contact posts to `/api/contact-dc` (`/api/contact` is an old
   address for the same code; no page uses it, so submissions there are
   labelled in Super Admin).
2. Every submission is saved first, so a lead is never lost to an email
   problem. Super Admin → **Contact Submissions** lists them, and the sidebar
   shows a red count of unread leads.
3. Then two emails go out through Brevo: the lead details to the leads inbox,
   and a thank-you to the visitor. Each submission shows whether they were
   sent, and the exact error if not, with the fix underneath.
4. Three optional answers help you prioritise: **What do you need?** (a
   service, or "Not sure yet"; a link from a service page picks it for the
   visitor), **Monthly budget** (ad spend plus our fee) and **Website or
   Amazon store link**. They show above the message in Super Admin and in the
   lead email, and the service goes in the email's subject. The lists live in
   `lib/marketing-contact.ts`. (The hidden `website` field is the bot trap;
   the real link field is `siteUrl`.)

## Spam protection

Checks run in this order (code: `app/api/contact-dc/route.js`,
`lib/contact-spam.ts`, `lib/turnstile.ts`):

| Check | What happens |
|---|---|
| Daily limits | 3 a day per IP address, browser, email and phone. |
| Hidden honeypot field | Bots that fill it get a fake "thank you"; nothing is saved. |
| Too few words or random letters | The visitor is asked to write a clear message. |
| Captcha (Cloudflare Turnstile) | Off until its keys are set (below). A failed check asks the visitor to try again. |
| Form token | The page gets a signed token when it loads. Scripts that post straight to the API have none; forms sent within 2 seconds of the page loading are bots. |
| Message checks | Links, gambling/crypto/adult words, people selling links or SEO to *us*, mostly Russian/Chinese text, throwaway email domains, placeholder phone numbers, a message sent before. |

A submission that scores 3 or more is **saved as spam**: it is kept under the
**Spam** filter, but no emails are sent and it does not count as a lead. Use
**Not spam** to move a real lead back, or **Mark spam** on one that got
through. **Re-check old submissions for spam** applies the message checks to
submissions saved before these checks existed.

## Turn on the captcha (5 minutes, free)

1. Sign in at dash.cloudflare.com (a free account is enough; the domain does
   not need to move to Cloudflare).
2. Open **Turnstile → Add widget**. Name it "digitalcorvids.com", add the
   hostname `digitalcorvids.com`, choose **Managed**, and create it.
3. Copy the **Site key** and the **Secret key**.
4. In Vercel → the project → **Settings → Environment Variables**, add for
   Production:
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` = the site key
   - `TURNSTILE_SECRET_KEY` = the secret key
5. Redeploy (Deployments → the latest one → Redeploy).

The captcha only switches on when **both** keys are set. Most visitors never
see it; Cloudflare shows a tick box only when something looks automated.
Super Admin → Contact Submissions → Email delivery check shows whether it is on.

## When lead emails fail

Super Admin → Contact Submissions → **Send test email** sends a test lead to
the leads inbox and shows Brevo's exact answer. Common answers:

| Brevo says | Fix |
|---|---|
| `BREVO_API_KEY is not set` | Add the key in Vercel → Environment Variables, redeploy. |
| `unrecognised IP address` | Brevo → Security → Authorised IPs: turn off blocking of unknown IPs. Vercel's server addresses change, so a fixed list cannot work. |
| `sender ... is not valid` | Brevo → Senders, Domains & Dedicated IPs: verify the sender address, or authenticate digitalcorvids.com. |
| `Key not found` / 401 | Create a new API key in Brevo → SMTP & API, update `BREVO_API_KEY`, redeploy. |
| `Not enough credits` / 402 | The Free plan's 300 emails a day ran out. The agency app's task emails share that limit; turn some categories off in Super Admin → Settings → Email, or upgrade Brevo. |
| `not yet activated` / `suspended` / 403 | Brevo paused the account (thank-you emails to fake addresses bounce, which Brevo penalises). Check the notice in Brevo or ask their support. |

After fixing it, use **Resend email** on any real lead whose email failed.

Settings the contact emails read, in order:

- Sender: `DC_CONTACT_SENDER_EMAIL`, else `BREVO_SENDER_EMAIL`, else `ADMIN_EMAIL`.
- Leads inbox: `DC_CONTACT_ADMIN_EMAIL`, else `ADMIN_EMAIL`, else the sender.
- On/off: Super Admin → Settings → Email → contact form emails.

The email check on the page shows which of these is in use (never the API
key itself).

"use client";

import { useState, useTransition } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    sendContactTestEmail,
    type ContactEmailCheck as ContactEmailCheckData,
} from "@/lib/actions/super-admin-contact-submissions";
import { explainContactEmailError } from "@/lib/contact-email-help";

type TestResult = Awaited<ReturnType<typeof sendContactTestEmail>>;
type Row = { label: string; value: string; ok: boolean; warnOnly?: boolean };

function describeAddress(email: string | null, variable: string | null, missing: string) {
    return email ? `${email} (${variable})` : missing;
}

export function ContactEmailCheck({ check }: { check: ContactEmailCheckData }) {
    const [pending, startTransition] = useTransition();
    const [result, setResult] = useState<TestResult | null>(null);
    const help = result?.error ? explainContactEmailError(result.error) : null;

    const rows: Row[] = [
        { label: "Brevo API key", value: check.apiKeySet ? "Set" : "Missing: add BREVO_API_KEY in Vercel", ok: check.apiKeySet },
        {
            label: "Sent from",
            value: describeAddress(check.senderEmail, check.senderVariable, "Missing: add BREVO_SENDER_EMAIL in Vercel"),
            ok: Boolean(check.senderEmail),
        },
        {
            label: "Leads go to",
            value: describeAddress(check.recipientEmail, check.recipientVariable, "Missing: add DC_CONTACT_ADMIN_EMAIL in Vercel"),
            ok: Boolean(check.recipientEmail),
        },
        {
            label: "Contact form emails",
            value: check.contactEmailsEnabled === false
                ? "Switched off in Super Admin → Settings → Email"
                : check.contactEmailsEnabled ? "On" : "Could not read the setting",
            ok: check.contactEmailsEnabled !== false,
        },
        {
            label: "Spam check (form token)",
            value: check.formTokensEnabled ? "On" : "Off: no JWT_SECRET or CONTACT_FORM_SECRET",
            ok: check.formTokensEnabled,
            warnOnly: true,
        },
        {
            label: "Captcha (Cloudflare Turnstile)",
            value: check.captchaEnabled ? "On" : "Off: add the two Turnstile keys in Vercel (see doc/contact-form.md)",
            ok: check.captchaEnabled,
            warnOnly: true,
        },
    ];

    const runTest = () => {
        startTransition(async () => {
            try {
                setResult(await sendContactTestEmail());
            } catch (error) {
                setResult({ ok: false, error: error instanceof Error ? error.message : String(error) });
            }
        });
    };

    return (
        <section className="bg-card border border-border rounded-lg p-5 space-y-4" aria-labelledby="contact-email-check">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 id="contact-email-check" className="text-lg font-semibold text-foreground">Email delivery check</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                        Each new lead is emailed to the inbox below. Send a test after changing any email setting.
                    </p>
                </div>
                <Button type="button" onClick={runTest} disabled={pending} className="gap-2">
                    {pending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    Send test email
                </Button>
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                {rows.map((row) => (
                    <div key={row.label} className="flex items-start gap-2">
                        {row.ok ? (
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-green-600" aria-hidden="true" />
                        ) : (
                            <AlertTriangle
                                className={`w-4 h-4 mt-0.5 shrink-0 ${row.warnOnly ? "text-amber-500" : "text-destructive"}`}
                                aria-hidden="true"
                            />
                        )}
                        <dt className="font-medium text-foreground whitespace-nowrap">{row.label}:</dt>
                        <dd className="text-muted-foreground break-words min-w-0">{row.value}</dd>
                    </div>
                ))}
            </dl>

            {result && (
                <div
                    role="status"
                    className={`rounded-md border p-3 text-sm ${result.ok ? "border-green-600/30 bg-green-600/5 text-foreground" : "border-destructive/30 bg-destructive/5 text-foreground"}`}
                >
                    {result.ok ? (
                        <p>
                            Test email accepted by Brevo{result.sentTo ? ` for ${result.sentTo}` : ""}. Check that inbox
                            (and its spam folder) in a minute.
                        </p>
                    ) : (
                        <>
                            <p className="font-medium">The test email was not sent.</p>
                            {result.error && <p className="mt-1 break-words text-muted-foreground">Brevo said: {result.error}</p>}
                            {help && <p className="mt-2">How to fix it: {help}</p>}
                        </>
                    )}
                </div>
            )}
        </section>
    );
}

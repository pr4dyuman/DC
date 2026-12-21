import Link from "next/link";
import type { ElementType } from "react";
import { Mail, MailWarning, Search, Inbox, CheckCircle2, ShieldAlert } from "lucide-react";
import {
    getContactEmailCheck,
    getContactSubmissions,
    getContactSubmissionStats,
    markContactSubmissionRead,
    recheckContactSubmissionsForSpam,
    resendContactNotification,
    setContactSubmissionSpam,
    type ContactEmailStatus,
} from "@/lib/actions/super-admin-contact-submissions";
import { explainContactEmailError } from "@/lib/contact-email-help";
import { ContactEmailCheck } from "./ContactEmailCheck";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { fmtDate } from "@/lib/date-utils";

type ContactSubmissionSearchParams = {
    page?: string;
    search?: string;
    status?: "all" | "unread" | "email_failed" | "spam";
};

type ContactSubmissionsPageProps = {
    searchParams?: Promise<ContactSubmissionSearchParams> | ContactSubmissionSearchParams;
};

const PAGE_SIZE = 25;

function getParam(value: string | string[] | undefined) {
    return Array.isArray(value) ? value[0] : value || "";
}

function getStatusBadge(status: ContactEmailStatus) {
    if (status === "sent") {
        return <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/10">Sent</Badge>;
    }

    if (status === "failed") {
        return <Badge variant="destructive">Failed</Badge>;
    }

    if (status === "skipped") {
        return <Badge variant="secondary">Skipped</Badge>;
    }

    return <Badge variant="outline">Pending</Badge>;
}

function buildHref(page: number, search: string, status: string) {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    if (search) params.set("search", search);
    if (status && status !== "all") params.set("status", status);
    const query = params.toString();
    return `/super-admin/contact-submissions${query ? `?${query}` : ""}`;
}

const outlineButtonClass =
    "inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md border border-input bg-background px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function statCard(label: string, value: number, icon: ElementType, tone: string) {
    const Icon = icon;
    return (
        <div className="bg-card border border-border rounded-lg shadow p-5">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-muted-foreground">{label}</p>
                    <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
                </div>
                <div className={`${tone} p-3 rounded-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
            </div>
        </div>
    );
}

export default async function ContactSubmissionsPage({ searchParams }: ContactSubmissionsPageProps) {
    const params = await searchParams;
    const page = Math.max(1, Number(getParam(params?.page)) || 1);
    const search = getParam(params?.search).trim();
    const statusParam = getParam(params?.status);
    const status = statusParam === "unread" || statusParam === "email_failed" || statusParam === "spam" ? statusParam : "all";

    const [stats, result, emailCheck] = await Promise.all([
        getContactSubmissionStats(),
        getContactSubmissions({ page, pageSize: PAGE_SIZE, search, status }),
        getContactEmailCheck(),
    ]);

    async function markRead(formData: FormData) {
        "use server";

        const id = String(formData.get("id") || "");
        if (id) {
            await markContactSubmissionRead(id);
        }
    }

    async function markSpam(formData: FormData) {
        "use server";

        const id = String(formData.get("id") || "");
        if (id) {
            await setContactSubmissionSpam(id, formData.get("spam") === "true");
        }
    }

    async function resendEmail(formData: FormData) {
        "use server";

        const id = String(formData.get("id") || "");
        if (id) {
            await resendContactNotification(id);
        }
    }

    async function recheckSpam() {
        "use server";

        await recheckContactSubmissionsForSpam();
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Contact Submissions</h1>
                    <p className="text-muted-foreground mt-1">
                        Every contact form message is saved here, even when an email fails. Spam is kept
                        under the Spam filter and sends no emails.
                    </p>
                </div>
                <form action={recheckSpam}>
                    <Button type="submit" variant="outline" title="Run the spam checks over older submissions and move spam to the Spam filter">
                        Re-check old submissions for spam
                    </Button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {statCard("Real Submissions", stats.total, Inbox, "bg-blue-500")}
                {statCard("Unread", stats.unread, Mail, "bg-amber-500")}
                {statCard("Email Failures", stats.emailFailures, MailWarning, "bg-red-500")}
                {statCard("Blocked as Spam", stats.spam, ShieldAlert, "bg-zinc-500")}
            </div>

            <ContactEmailCheck check={emailCheck} />

            <form className="bg-card border border-border rounded-lg p-4" action="/super-admin/contact-submissions">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_220px_auto] gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                        <Input
                            name="search"
                            defaultValue={search}
                            placeholder="Search name, email, phone, company, message..."
                            className="pl-10"
                        />
                    </div>
                    <select
                        name="status"
                        defaultValue={status}
                        className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground"
                    >
                        <option value="all">All real submissions</option>
                        <option value="unread">Unread only</option>
                        <option value="email_failed">Email failures</option>
                        <option value="spam">Spam</option>
                    </select>
                    <div className="flex gap-2">
                        <Button type="submit">Filter</Button>
                        {(search || status !== "all") && (
                            <Link className={outlineButtonClass} href="/super-admin/contact-submissions">
                                Clear
                            </Link>
                        )}
                    </div>
                </div>
            </form>

            <div className="bg-card border border-border rounded-lg overflow-hidden">
                {result.submissions.length === 0 ? (
                    <div className="p-8 text-center text-muted-foreground">No contact submissions found.</div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead>Contact</TableHead>
                                <TableHead>Message</TableHead>
                                <TableHead>Lead email</TableHead>
                                <TableHead>Thank-you</TableHead>
                                <TableHead>Submitted</TableHead>
                                <TableHead className="text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {result.submissions.map((submission) => {
                                const emailHelp = explainContactEmailError(submission.emailError);
                                const canResend = !submission.spam && submission.adminEmailStatus !== "sent";

                                return (
                                    <TableRow key={submission.id} className={!submission.readAt && !submission.spam ? "bg-amber-500/5" : undefined}>
                                        <TableCell className="min-w-52 max-w-64">
                                            <div className="font-medium text-foreground break-words">{submission.fullName}</div>
                                            {submission.companyName && (
                                                <div className="text-sm text-muted-foreground break-words">{submission.companyName}</div>
                                            )}
                                            <a className="text-sm text-primary hover:underline break-all" href={`mailto:${submission.email}`}>
                                                {submission.email}
                                            </a>
                                            <div className="text-sm text-muted-foreground">{submission.phone}</div>
                                            {submission.source === "contact_api_legacy" && (
                                                <div className="mt-1 text-xs text-muted-foreground">Sent to the old /api/contact address</div>
                                            )}
                                        </TableCell>
                                        <TableCell className="min-w-[300px] max-w-2xl">
                                            {(submission.serviceLabel || submission.budgetLabel || submission.siteUrl) && (
                                                <div className="mb-2 flex flex-wrap gap-1.5 text-xs">
                                                    {submission.serviceLabel && (
                                                        <span className="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-foreground">Needs: {submission.serviceLabel}</span>
                                                    )}
                                                    {submission.budgetLabel && (
                                                        <span className="rounded-full bg-muted px-2 py-0.5 text-foreground">Budget: {submission.budgetLabel}</span>
                                                    )}
                                                    {submission.siteUrl && (
                                                        <a
                                                            className="max-w-full truncate rounded-full bg-muted px-2 py-0.5 text-primary hover:underline"
                                                            href={submission.siteUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer nofollow"
                                                            title={submission.siteUrl}
                                                        >
                                                            {submission.siteUrl.replace(/^https?:\/\//, "")}
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                            <div className="max-h-56 overflow-y-auto whitespace-pre-wrap break-words rounded-md bg-muted/60 p-3 text-sm leading-6 text-foreground">
                                                {submission.message}
                                                {submission.spam && submission.spamReasons.length > 0 && (
                                                    <div className="mt-3 border-t border-border pt-3 text-xs leading-5 text-muted-foreground">
                                                        Marked as spam (score {submission.spamScore}): {submission.spamReasons.join("; ")}
                                                    </div>
                                                )}
                                            </div>
                                            {submission.emailError && (
                                                // Outside the scrolling message box, so the fix is always visible.
                                                <div className="mt-2 rounded-md border border-destructive/30 bg-destructive/5 p-3 text-xs leading-5 break-words">
                                                    <div className="text-destructive">Email error: {submission.emailError}</div>
                                                    {emailHelp && <div className="mt-1 text-foreground">How to fix it: {emailHelp}</div>}
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell>{getStatusBadge(submission.adminEmailStatus)}</TableCell>
                                        <TableCell>{getStatusBadge(submission.userEmailStatus)}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                                            {submission.createdAt ? fmtDate(submission.createdAt, "UTC", "en-US") : "Unknown"}
                                        </TableCell>
                                        <TableCell className="text-right whitespace-nowrap">
                                            <div className="flex flex-col items-end gap-2">
                                                {submission.spam ? (
                                                    <Badge variant="secondary">Spam</Badge>
                                                ) : submission.readAt ? (
                                                    <Badge variant="outline" className="gap-1">
                                                        <CheckCircle2 className="w-3 h-3" />
                                                        Read
                                                    </Badge>
                                                ) : (
                                                    <form action={markRead}>
                                                        <input type="hidden" name="id" value={submission.id} />
                                                        <Button size="sm" variant="outline" type="submit">
                                                            Mark read
                                                        </Button>
                                                    </form>
                                                )}
                                                {canResend && (
                                                    <form action={resendEmail}>
                                                        <input type="hidden" name="id" value={submission.id} />
                                                        <Button size="sm" variant="outline" type="submit">
                                                            Resend email
                                                        </Button>
                                                    </form>
                                                )}
                                                <form action={markSpam}>
                                                    <input type="hidden" name="id" value={submission.id} />
                                                    <input type="hidden" name="spam" value={submission.spam ? "false" : "true"} />
                                                    <Button size="sm" variant="ghost" type="submit">
                                                        {submission.spam ? "Not spam" : "Mark spam"}
                                                    </Button>
                                                </form>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                )}

                {result.totalPages > 1 && (
                    <div className="border-t border-border p-4 flex items-center justify-between gap-3">
                        <p className="text-sm text-muted-foreground">
                            Page {result.page} of {result.totalPages} ({result.total} submissions)
                        </p>
                        <div className="flex gap-2">
                            {result.page > 1 ? (
                                <Link className={outlineButtonClass} href={buildHref(result.page - 1, search, status)}>
                                    Previous
                                </Link>
                            ) : (
                                <span className={`${outlineButtonClass} pointer-events-none opacity-50`}>Previous</span>
                            )}
                            {result.page < result.totalPages ? (
                                <Link className={outlineButtonClass} href={buildHref(result.page + 1, search, status)}>
                                    Next
                                </Link>
                            ) : (
                                <span className={`${outlineButtonClass} pointer-events-none opacity-50`}>Next</span>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

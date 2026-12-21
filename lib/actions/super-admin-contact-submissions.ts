"use server";

import "server-only";

import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/marketing-db";
import Contact from "@/models/marketing/Contact";
import { getContactEmailSetup, sendAdminNotificationEmail } from "@/lib/email";
import {
    describeMarketingContactService,
    getMarketingContactBudget,
    normaliseMarketingContactLink,
} from "@/lib/marketing-contact";
import { isTurnstileEnabled } from "@/lib/turnstile";
import { getContactFormSecret, scoreContactSubmission } from "@/lib/contact-spam";
import { sanitizeString } from "@/lib/validation";
import { verifySuperAdmin } from "./super-admin-shared";

export type ContactEmailStatus = "pending" | "sent" | "failed" | "skipped";

export type ContactSubmission = {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    companyName: string;
    message: string;
    /** "What do you need?": a service slug, "not-sure" or "". */
    service: string;
    /** The chosen service in words, e.g. "Amazon ads". */
    serviceLabel: string;
    /** The monthly budget band in words, or "". */
    budgetLabel: string;
    /** "Website or Amazon store link" as a full https:// address, or "". */
    siteUrl: string;
    source: string;
    userEmailStatus: ContactEmailStatus;
    adminEmailStatus: ContactEmailStatus;
    emailError: string;
    spam: boolean;
    spamScore: number;
    spamReasons: string[];
    readAt: string | null;
    createdAt: string;
    updatedAt: string;
};

export type ContactSubmissionFilters = {
    page?: number;
    pageSize?: number;
    search?: string;
    status?: "all" | "unread" | "email_failed" | "spam";
};

const PAGE_PATH = "/super-admin/contact-submissions";
// Real submissions: everything not marked as spam (older ones have no flag).
const NOT_SPAM = { spam: { $ne: true } };

function escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizePage(value: unknown, fallback: number) {
    const page = Number(value);
    return Number.isFinite(page) ? Math.max(1, Math.floor(page)) : fallback;
}

function assertSubmissionId(id: string) {
    if (!/^[a-f0-9]{24}$/i.test(id)) throw new Error("Invalid submission id");
    return id;
}

function toSubmission(contact: Record<string, unknown>): ContactSubmission {
    return {
        id: String(contact._id || ""),
        fullName: String(contact.fullName || ""),
        email: String(contact.email || ""),
        phone: String(contact.phone || ""),
        companyName: String(contact.companyName || ""),
        message: String(contact.message || ""),
        service: String(contact.service || ""),
        serviceLabel: describeMarketingContactService(String(contact.service || "")),
        budgetLabel: getMarketingContactBudget(contact.budget)?.label || "",
        siteUrl: normaliseMarketingContactLink(contact.siteUrl),
        source: String(contact.source || "contact_page"),
        userEmailStatus: normalizeEmailStatus(contact.userEmailStatus),
        adminEmailStatus: normalizeEmailStatus(contact.adminEmailStatus),
        emailError: String(contact.emailError || ""),
        spam: contact.spam === true,
        spamScore: Number(contact.spamScore) || 0,
        spamReasons: Array.isArray(contact.spamReasons) ? contact.spamReasons.map(String) : [],
        readAt: contact.readAt ? new Date(String(contact.readAt)).toISOString() : null,
        createdAt: contact.createdAt ? new Date(String(contact.createdAt)).toISOString() : "",
        updatedAt: contact.updatedAt ? new Date(String(contact.updatedAt)).toISOString() : "",
    };
}

function normalizeEmailStatus(value: unknown): ContactEmailStatus {
    return value === "sent" || value === "failed" || value === "skipped" || value === "pending"
        ? value
        : "pending";
}

const EMAIL_FAILED = [
    { userEmailStatus: "failed" },
    { adminEmailStatus: "failed" },
];

function buildContactQuery(filters: ContactSubmissionFilters) {
    const conditions: Record<string, unknown>[] = [
        filters.status === "spam" ? { spam: true } : NOT_SPAM,
    ];

    if (filters.status === "unread") {
        conditions.push({ readAt: { $exists: false } });
    }

    if (filters.status === "email_failed") {
        conditions.push({ $or: EMAIL_FAILED });
    }

    const search = sanitizeString(filters.search || "", 120).trim();
    if (search) {
        const pattern = new RegExp(escapeRegex(search), "i");
        conditions.push({
            $or: [
                { fullName: pattern },
                { email: pattern },
                { phone: pattern },
                { companyName: pattern },
                { message: pattern },
                { siteUrl: pattern },
            ],
        });
    }

    return conditions.length === 1 ? conditions[0] : { $and: conditions };
}

export async function getContactSubmissions(filters: ContactSubmissionFilters = {}) {
    await verifySuperAdmin();
    await dbConnect();

    const page = normalizePage(filters.page, 1);
    const pageSize = Math.min(100, Math.max(10, normalizePage(filters.pageSize, 25)));
    const query = buildContactQuery(filters);

    const [total, contacts] = await Promise.all([
        Contact.countDocuments(query),
        Contact.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * pageSize)
            .limit(pageSize)
            .lean(),
    ]);

    return {
        submissions: contacts.map((contact: Record<string, unknown>) => toSubmission(contact)),
        total,
        page,
        pageSize,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
    };
}

export async function getContactSubmissionStats() {
    await verifySuperAdmin();
    await dbConnect();

    const [total, unread, emailFailures, spam] = await Promise.all([
        Contact.countDocuments(NOT_SPAM),
        Contact.countDocuments({ ...NOT_SPAM, readAt: { $exists: false } }),
        Contact.countDocuments({ ...NOT_SPAM, $or: EMAIL_FAILED }),
        Contact.countDocuments({ spam: true }),
    ]);

    return { total, unread, emailFailures, spam };
}

/** Unread real submissions, for the badge in the Super Admin sidebar. */
export async function getUnreadContactSubmissionCount() {
    await verifySuperAdmin();
    await dbConnect();
    return Contact.countDocuments({ ...NOT_SPAM, readAt: { $exists: false } });
}

export async function markContactSubmissionRead(id: string) {
    await verifySuperAdmin();
    await dbConnect();

    await Contact.updateOne(
        { _id: assertSubmissionId(id) },
        { $set: { readAt: new Date() } },
    );

    revalidatePath(PAGE_PATH);
}

/** Move a submission to or from the Spam list. */
export async function setContactSubmissionSpam(id: string, spam: boolean) {
    await verifySuperAdmin();
    await dbConnect();

    await Contact.updateOne(
        { _id: assertSubmissionId(id) },
        spam ? { $set: { spam: true, readAt: new Date() } } : { $set: { spam: false }, $unset: { readAt: "" } },
    );

    revalidatePath(PAGE_PATH);
}

const RECHECK_LIMIT = 1000;

/**
 * Runs the message checks (links, spam words, sales pitches, throwaway
 * emails, repeated messages) over submissions saved before the spam checks
 * existed, and moves the ones that score as spam to the Spam list. Form token
 * checks cannot be applied after the fact. "Not spam" undoes it.
 */
export async function recheckContactSubmissionsForSpam() {
    await verifySuperAdmin();
    await dbConnect();

    const contacts = await Contact.find(NOT_SPAM)
        .sort({ createdAt: -1 })
        .limit(RECHECK_LIMIT)
        .select("fullName email phone companyName message")
        .lean() as Record<string, unknown>[];

    const messageCounts = new Map<string, number>();
    for (const contact of contacts) {
        const key = String(contact.message || "").trim().toLowerCase();
        messageCounts.set(key, (messageCounts.get(key) || 0) + 1);
    }

    let moved = 0;
    for (const contact of contacts) {
        const message = String(contact.message || "");
        const check = scoreContactSubmission({
            fullName: String(contact.fullName || ""),
            email: String(contact.email || ""),
            phone: String(contact.phone || ""),
            companyName: String(contact.companyName || ""),
            message,
            token: null,
            duplicateMessage: (messageCounts.get(message.trim().toLowerCase()) || 0) > 1,
        });
        if (!check.isSpam) continue;
        await Contact.updateOne(
            { _id: contact._id },
            { $set: { spam: true, spamScore: check.score, spamReasons: check.reasons.map((reason) => `Re-check: ${reason}`) } },
        );
        moved += 1;
    }

    revalidatePath(PAGE_PATH);
    return { checked: contacts.length, moved };
}

/** Send the "new submission" email again, e.g. after fixing the email settings. */
export async function resendContactNotification(id: string) {
    await verifySuperAdmin();
    await dbConnect();

    const contact = await Contact.findById(assertSubmissionId(id)).lean() as Record<string, unknown> | null;
    if (!contact) throw new Error("Submission not found");

    let adminEmailStatus: ContactEmailStatus = "sent";
    let emailError = "";
    try {
        const result = await sendAdminNotificationEmail({
            fullName: String(contact.fullName || ""),
            email: String(contact.email || ""),
            phone: String(contact.phone || ""),
            companyName: String(contact.companyName || ""),
            message: String(contact.message || ""),
            service: String(contact.service || ""),
            budget: String(contact.budget || ""),
            siteUrl: normaliseMarketingContactLink(contact.siteUrl),
        });
        if (result?.skipped) adminEmailStatus = "skipped";
    } catch (error) {
        adminEmailStatus = "failed";
        emailError = (error instanceof Error ? error.message : String(error)).slice(0, 1000);
    }

    await Contact.updateOne({ _id: contact._id }, { $set: { adminEmailStatus, emailError } });
    revalidatePath(PAGE_PATH);
    return { adminEmailStatus, emailError };
}

export type ContactEmailCheck = {
    apiKeySet: boolean;
    senderEmail: string | null;
    senderVariable: string | null;
    recipientEmail: string | null;
    recipientVariable: string | null;
    contactEmailsEnabled: boolean | null;
    captchaEnabled: boolean;
    formTokensEnabled: boolean;
};

/** Which addresses and checks the contact form uses. Never returns keys. */
export async function getContactEmailCheck(): Promise<ContactEmailCheck> {
    await verifySuperAdmin();
    const setup = await getContactEmailSetup();
    return {
        ...setup,
        captchaEnabled: isTurnstileEnabled(),
        formTokensEnabled: Boolean(getContactFormSecret()),
    };
}

/** Sends a test "new submission" email to the leads inbox and reports what happened. */
export async function sendContactTestEmail(): Promise<{ ok: boolean; skipped?: boolean; error?: string; sentTo?: string | null }> {
    await verifySuperAdmin();
    const setup = await getContactEmailSetup();
    try {
        const result = await sendAdminNotificationEmail(
            {
                fullName: "Website test",
                email: setup.recipientEmail || "test@digitalcorvids.com",
                phone: "+91-8003177679",
                companyName: "Digital Corvids",
                message: "This is a test from Super Admin → Contact Submissions. If it reached the leads inbox, website leads will too.",
            },
            { test: true },
        );
        return result?.skipped
            ? { ok: false, skipped: true, error: "Contact form emails are switched off in Super Admin → Settings → Email.", sentTo: setup.recipientEmail }
            : { ok: true, sentTo: setup.recipientEmail };
    } catch (error) {
        return { ok: false, error: (error instanceof Error ? error.message : String(error)).slice(0, 1000), sentTo: setup.recipientEmail };
    }
}

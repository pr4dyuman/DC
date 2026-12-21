import { MARKETING_PHONE_E164 } from "@/lib/marketing-seo";

/**
 * Links into the contact form and to WhatsApp.
 *
 * A service page links to /contact?service=<slug>#contact-form, where <slug>
 * is the page's path segment (/services/seo -> "seo"); the homepage's free
 * plan button adds ?intent=plan. The contact form then starts the message
 * with that request, so a visitor knows what to write and the enquiry says
 * which service it is about.
 */
export const MARKETING_CONTACT_SERVICES = [
    { slug: "performance-marketing", label: "performance marketing" },
    { slug: "amazon-ads", label: "Amazon ads" },
    { slug: "meta-ads", label: "Meta (Facebook and Instagram) ads" },
    { slug: "seo", label: "SEO" },
    { slug: "social-media-marketing", label: "social media marketing" },
    { slug: "influencer-marketing", label: "influencer marketing" },
    { slug: "web-development", label: "web development" },
    { slug: "video-production-ad", label: "video production" },
] as const;

export type MarketingContactServiceSlug = (typeof MARKETING_CONTACT_SERVICES)[number]["slug"];

export const MARKETING_CONTACT_PLAN_INTENT = "plan";

// Older links name services that have since moved (/services/ppc became
// /services/performance-marketing); they still fill in the form.
const RENAMED_CONTACT_SERVICES: Record<string, MarketingContactServiceSlug> = {
    ppc: "performance-marketing",
};

export function getMarketingContactService(slug: string | null | undefined) {
    if (!slug) {
        return undefined;
    }

    const current = RENAMED_CONTACT_SERVICES[slug] ?? slug;
    return MARKETING_CONTACT_SERVICES.find((service) => service.slug === current);
}

/** The form's "What do you need?" answer when the visitor is not sure. */
export const MARKETING_CONTACT_NOT_SURE = "not-sure";

/** Monthly budget bands on the contact form: ad spend plus our fee. */
export const MARKETING_CONTACT_BUDGETS = [
    { value: "under-50k", label: "Under ₹50,000 a month" },
    { value: "50k-1l", label: "₹50,000 to ₹1 lakh a month" },
    { value: "1l-3l", label: "₹1 lakh to ₹3 lakh a month" },
    { value: "over-3l", label: "Over ₹3 lakh a month" },
    { value: "not-sure", label: "Not sure yet" },
] as const;

export function getMarketingContactBudget(value: unknown) {
    return MARKETING_CONTACT_BUDGETS.find((budget) => budget.value === value);
}

function capitalise(text: string) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/** A service as the form's list shows it: "Amazon ads", "Performance marketing". */
export function getMarketingContactServiceOptionLabel(service: { label: string }) {
    return capitalise(service.label);
}

/**
 * The service a submission chose, as a slug the server keeps: a known
 * service, "not-sure", or "" for no answer.
 */
export function normaliseMarketingContactServiceChoice(value: unknown): string {
    if (value === MARKETING_CONTACT_NOT_SURE) return MARKETING_CONTACT_NOT_SURE;
    return typeof value === "string" ? getMarketingContactService(value.trim())?.slug ?? "" : "";
}

const CONTACT_LINK_MAX_LENGTH = 300;

/**
 * The form's "Website or Amazon store link" as a full https:// address, or
 * "" when it is empty or not a link ("yourstore.com" becomes
 * "https://yourstore.com"; text with spaces or no domain is dropped).
 */
export function normaliseMarketingContactLink(value: unknown): string {
    if (typeof value !== "string") return "";
    const link = value.trim();
    if (!link || link.length > CONTACT_LINK_MAX_LENGTH || /[\s<>"'`]/.test(link)) return "";
    const withScheme = /^https?:\/\//i.test(link) ? link : `https://${link}`;
    try {
        const url = new URL(withScheme);
        const labels = url.hostname.split(".");
        if (labels.length < 2 || labels.some((label) => !label) || !/^(?:[a-z]{2,}|xn--[a-z0-9-]+)$/i.test(labels[labels.length - 1])) {
            return "";
        }
        return url.href;
    } catch {
        return "";
    }
}

/** The chosen service in words, for the lead email and Super Admin. */
export function describeMarketingContactService(value: string | null | undefined): string {
    if (value === MARKETING_CONTACT_NOT_SURE) return "Not sure yet";
    const service = getMarketingContactService(value);
    return service ? getMarketingContactServiceOptionLabel(service) : "";
}

export function getMarketingContactHref(
    options: { service?: MarketingContactServiceSlug; intent?: typeof MARKETING_CONTACT_PLAN_INTENT } = {},
) {
    const params = new URLSearchParams();
    if (options.service) {
        params.set("service", options.service);
    }
    if (options.intent) {
        params.set("intent", options.intent);
    }

    const query = params.toString();
    return `/contact${query ? `?${query}` : ""}#contact-form`;
}

/** The opening line for the contact form's message, or "" when the link names no request. */
export function getMarketingContactMessage(service: string | null | undefined, intent: string | null | undefined) {
    const entry = getMarketingContactService(service);
    if (entry) {
        return `Hi Digital Corvids, I'm interested in ${entry.label} for my business. Here's a bit about us and what we'd like to achieve: `;
    }

    if (intent === MARKETING_CONTACT_PLAN_INTENT) {
        return "Hi Digital Corvids, I'd like a free marketing plan for my business. Here's a bit about us and what we'd like to achieve: ";
    }

    return "";
}

const WHATSAPP_NUMBER = MARKETING_PHONE_E164.replace(/\D/g, "");

function getWhatsAppTopic(pathname: string) {
    const service = MARKETING_CONTACT_SERVICES.find(
        (entry) => pathname === `/services/${entry.slug}` || pathname.startsWith(`/services/${entry.slug}/`),
    );
    if (service) {
        return `your ${service.label} services`;
    }

    if (pathname.startsWith("/agency-os") || pathname.startsWith("/get-started")) {
        return "Agency OS";
    }

    if (pathname.startsWith("/templates")) {
        return "your website templates";
    }

    if (pathname.startsWith("/products")) {
        return "your products";
    }

    return "your services";
}

/** A wa.me chat link whose first message names what the visitor was looking at. */
export function getMarketingWhatsAppHref(pathname: string | null | undefined) {
    const text = `Hi Digital Corvids, I'd like to know more about ${getWhatsAppTopic(pathname || "/")}.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

import type { MarketingContactServiceSlug } from "@/lib/marketing-contact";
import { buildMarketingMetadata } from "@/lib/marketing-seo";
import type { ServicePageData } from "@/lib/marketing-service-pages";

import aiSeo from "./ai-seo";
import d2cEcommerce from "./d2c-ecommerce";
import fashion from "./fashion";
import healthcare from "./healthcare";
import hotels from "./hotels";
import jewellery from "./jewellery";
import skincareBeauty from "./skincare-beauty";
import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";

/**
 * Specialist pages that use the service page layout
 * (components/marketing/services/ServicePage.jsx) without being one of the
 * six core services: /services/ai-seo and the industry pages under
 * /industries. Each targets searches the core pages do not, such as
 * "ai seo company in jaipur" or "jewellery website development company in
 * jaipur" (see doc/visitor-growth-plan.md).
 *
 * They are kept out of MARKETING_SERVICE_PAGES so the homepage and /services
 * keep their six-card layout, and so the contact form's service list does
 * not change: each page names the existing service its enquiries start on.
 */
export type LandingPageData = Omit<ServicePageData, "slug"> & {
    slug: string;
    /** The contact form service enquiries start on, or null for a general enquiry. */
    contactService: MarketingContactServiceSlug | null;
    /** Where the page sits, for the breadcrumb and its search data. */
    parent: { name: string; path: string };
    /** A short name for links to the page, e.g. in the menu and footer. */
    navLabel: string;
    /** The page title in search results; under 60 characters. */
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
};

export const MARKETING_INDUSTRIES_PARENT = { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH };

export const MARKETING_AI_SEO_PAGE: LandingPageData = aiSeo;

/** Shown on /industries in this order. */
// Brands that sell online first (the owner's main clients), then the rest.
export const MARKETING_INDUSTRY_PAGES: LandingPageData[] = [d2cEcommerce, skincareBeauty, fashion, jewellery, healthcare, hotels];

export const MARKETING_LANDING_PAGES: LandingPageData[] = [MARKETING_AI_SEO_PAGE, ...MARKETING_INDUSTRY_PAGES];

export function getMarketingIndustryPage(slug: string) {
    return MARKETING_INDUSTRY_PAGES.find((page) => page.slug === slug) ?? null;
}

/** The page's metadata, with a shared-link image that shows its title. */
export function getMarketingLandingPageMetadata(page: LandingPageData) {
    return buildMarketingMetadata({
        title: page.metaTitle,
        description: page.metaDescription,
        path: page.path,
        image: `/og-image?title=${encodeURIComponent(page.title)}`,
        keywords: page.keywords,
    });
}

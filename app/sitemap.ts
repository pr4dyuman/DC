import type { MetadataRoute } from "next";

import { LEGACY_REDIRECTED_BLOG_SLUGS, REMOVED_BLOG_SLUGS } from "@/lib/marketing-blog-cleanup";
import dbConnect from "@/lib/marketing-db";
import {
    isMarketingBlogPlaceholderImage,
    normalizeMarketingCanonicalUrl,
    toAbsoluteMarketingImageUrl,
} from "@/lib/marketing-blog-utils";
import { hasCaseStudyPage } from "@/lib/marketing-portfolio";
import { loadCaseStudies } from "@/lib/marketing-portfolio-store";
import { MARKETING_AI_SEO_PAGE, MARKETING_INDUSTRIES_PARENT, MARKETING_INDUSTRY_PAGES } from "@/lib/marketing-landing-pages";
import { getMarketingTemplates } from "@/lib/marketing-templates";
import { ACOS_CALCULATOR } from "@/lib/marketing-tools";
import { MARKETING_CITY_PAGES } from "@/lib/marketing-cities";
import Blog from "@/models/marketing/Blog";

// Published blogs are stored in MongoDB, so keep the sitemap fresh for crawlers
// immediately after a post is published or corrected.
export const dynamic = "force-dynamic";

const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://digitalcorvids.com"
).replace(/\/+$/, "");

type MarketingSitemapBlog = {
    slug?: string;
    canonicalUrl?: string;
    image?: string;
    updatedAt?: string | Date;
    publishedAt?: string | Date;
    createdAt?: string | Date;
};

function toDate(value?: string | Date) {
    if (!value) {
        return undefined;
    }

    const parsed = value instanceof Date ? value : new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

function withSiteUrl(path: string) {
    return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function normalizeHost(hostname: string) {
    return hostname.trim().toLowerCase().replace(/^www\./, "");
}

function isSameSiteUrl(value: string) {
    try {
        const candidate = new URL(value);
        const site = new URL(SITE_URL);
        return normalizeHost(candidate.hostname) === normalizeHost(site.hostname);
    } catch {
        return false;
    }
}

function toSitemapPageUrl(value: string, fallbackPath: string) {
    if (isSameSiteUrl(value)) {
        return value;
    }

    return withSiteUrl(fallbackPath);
}

function toSitemapImageUrl(value?: string) {
    if (isMarketingBlogPlaceholderImage(value)) {
        return undefined;
    }

    const imageUrl = toAbsoluteMarketingImageUrl(value, "");
    if (!imageUrl) {
        return undefined;
    }

    return /^https?:\/\//i.test(imageUrl) ? imageUrl : withSiteUrl(imageUrl);
}

// Static pages have no tracked modification date, so they get no lastmod
// instead of a fixed date that goes stale. /blog takes the newest post's date
// further down.
function staticEntry(
    path: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
): MetadataRoute.Sitemap[number] {
    return {
        url: withSiteUrl(path),
        changeFrequency,
        priority,
    };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticEntries: MetadataRoute.Sitemap = [
        staticEntry("/", "weekly", 1),
        staticEntry("/about", "monthly", 0.8),
        staticEntry("/portfolio", "monthly", 0.8),
        ...(await loadCaseStudies())
            .filter(hasCaseStudyPage)
            .map((study) => staticEntry(`/portfolio/${study.slug}`, "monthly", 0.7)),
        staticEntry("/products", "monthly", 0.7),
        staticEntry("/agency-os", "monthly", 0.75),
        staticEntry("/templates", "monthly", 0.8),
        ...getMarketingTemplates().map((template) => staticEntry(template.path, "monthly", 0.7)),
        staticEntry("/services", "monthly", 0.9),
        staticEntry("/services/performance-marketing", "monthly", 0.85),
        staticEntry("/services/amazon-ads", "monthly", 0.85),
        staticEntry(ACOS_CALCULATOR.path, "monthly", 0.7),
        ...MARKETING_CITY_PAGES.map((page) => staticEntry(page.path, "monthly", 0.8)),
        staticEntry("/services/meta-ads", "monthly", 0.8),
        staticEntry("/services/seo", "monthly", 0.85),
        staticEntry("/services/web-development", "monthly", 0.85),
        staticEntry("/services/social-media-marketing", "monthly", 0.8),
        staticEntry("/services/video-production-ad", "monthly", 0.75),
        staticEntry("/services/influencer-marketing", "monthly", 0.75),
        staticEntry(MARKETING_AI_SEO_PAGE.path, "monthly", 0.8),
        staticEntry(MARKETING_INDUSTRIES_PARENT.path, "monthly", 0.75),
        ...MARKETING_INDUSTRY_PAGES.map((page) => staticEntry(page.path, "monthly", 0.75)),
        staticEntry("/contact", "monthly", 0.7),
        staticEntry("/privacy", "yearly", 0.3),
        staticEntry("/get-started", "monthly", 0.7),
        staticEntry("/blog", "daily", 0.9),
    ];

    try {
        await dbConnect();

        const blogs = await Blog.find({ status: "published" })
            .select("slug canonicalUrl image updatedAt publishedAt createdAt")
            .sort({ publishedAt: -1, createdAt: -1 })
            .lean();

        const blogEntries: MetadataRoute.Sitemap = [];

        for (const blog of blogs as MarketingSitemapBlog[]) {
            const slug = blog.slug?.trim();
            if (!slug) {
                continue;
            }
            if (LEGACY_REDIRECTED_BLOG_SLUGS.has(slug) || REMOVED_BLOG_SLUGS.has(slug)) {
                continue;
            }

            const canonicalUrl =
                normalizeMarketingCanonicalUrl(blog.canonicalUrl, slug) ||
                withSiteUrl(`/blog/${slug}`);
            const sitemapUrl = toSitemapPageUrl(canonicalUrl, `/blog/${slug}`);
            const imageUrl = toSitemapImageUrl(blog.image);

            blogEntries.push({
                url: sitemapUrl,
                lastModified:
                    toDate(blog.updatedAt) ||
                    toDate(blog.publishedAt) ||
                    toDate(blog.createdAt),
                changeFrequency: "weekly",
                priority: 0.75,
                images: imageUrl ? [imageUrl] : undefined,
            });
        }

        // The /blog listing changes whenever a post is published or updated.
        let newestPostModified: Date | undefined;
        for (const entry of blogEntries) {
            if (
                entry.lastModified instanceof Date &&
                (!newestPostModified || entry.lastModified > newestPostModified)
            ) {
                newestPostModified = entry.lastModified;
            }
        }

        const blogIndexEntry = staticEntries.find((entry) => entry.url === withSiteUrl("/blog"));
        if (blogIndexEntry && newestPostModified) {
            blogIndexEntry.lastModified = newestPostModified;
        }

        return [...staticEntries, ...blogEntries];
    } catch (error) {
        console.warn("[Sitemap] Failed to load published blogs for sitemap.", error);
        return staticEntries;
    }
}

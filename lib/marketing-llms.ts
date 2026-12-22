import { LEGACY_REDIRECTED_BLOG_SLUGS, REMOVED_BLOG_SLUGS } from "@/lib/marketing-blog-cleanup";
import dbConnect from "@/lib/marketing-db";
import Blog from "@/models/marketing/Blog";
import { ACOS_CALCULATOR } from "@/lib/marketing-tools";
import { MARKETING_CITY_PAGES } from "@/lib/marketing-cities";
import {
    MARKETING_DEFAULT_DESCRIPTION,
    MARKETING_EMAIL,
    MARKETING_HOURS,
    MARKETING_OFFICES,
    MARKETING_PHONE,
    MARKETING_PHONE_ALT,
    MARKETING_SITE_NAME,
    MARKETING_SITE_URL,
    formatMarketingAddress,
    marketingAbsoluteUrl,
} from "@/lib/marketing-seo";
import { normalizeMarketingCanonicalUrl } from "@/lib/marketing-blog-utils";
import { hasCaseStudyPage } from "@/lib/marketing-portfolio";
import { loadCaseStudies } from "@/lib/marketing-portfolio-store";
import { MARKETING_AI_SEO_PAGE, MARKETING_INDUSTRIES_PARENT, MARKETING_INDUSTRY_PAGES } from "@/lib/marketing-landing-pages";
import { MARKETING_PRODUCTS } from "@/lib/marketing-products";
import { getMarketingTemplates } from "@/lib/marketing-templates";

type LlmsBlog = {
    title?: string;
    slug?: string;
    shortDescription?: string;
    metaDescription?: string;
    category?: string;
    canonicalUrl?: string;
    updatedAt?: string | Date;
    publishedAt?: string | Date;
    createdAt?: string | Date;
};

const CORE_PAGES = [
    {
        title: "Home",
        path: "/",
        description: "Digital Corvids overview, primary services, agency positioning, and calls to action.",
    },
    {
        title: "About Digital Corvids",
        path: "/about",
        description: "Agency background, team positioning, values, and service philosophy.",
    },
    {
        title: "Services",
        path: "/services",
        description: "Index of Digital Corvids digital marketing and web services.",
    },
    {
        title: "Portfolio",
        path: "/portfolio",
        description: "Selected client websites and web apps, and examples of how each marketing service is reported.",
    },
    {
        title: "Blog",
        path: "/blog",
        description: "Published Digital Corvids insights on SEO, marketing, content, AI workflows, and growth.",
    },
    {
        title: "Contact",
        path: "/contact",
        description: "Enquiry form and contact details (phone, email, WhatsApp) for Digital Corvids in Jaipur, Rajasthan and Bengaluru, Karnataka.",
    },
];

// Websites and marketing planned for one industry (lib/marketing-landing-pages).
const INDUSTRY_PAGES = [
    {
        title: "Industries",
        path: MARKETING_INDUSTRIES_PARENT.path,
        description: "Index of the industries Digital Corvids plans websites and marketing for.",
    },
    ...MARKETING_INDUSTRY_PAGES.map((page) => ({
        title: page.seo.name,
        path: page.path,
        description: page.seo.description,
    })),
];

// Products are things Digital Corvids makes, separate from its marketing services.
const PRODUCT_PAGES = [
    {
        title: "Products",
        path: "/products",
        description: "Overview of the products Digital Corvids makes: Agency OS, website templates and zSEO.ai.",
    },
    ...MARKETING_PRODUCTS.map((product) => ({
        title: product.name,
        ...(product.external ? { url: product.href } : { path: product.href }),
        description: product.description,
    })),
    {
        title: "Agency OS Free Trial",
        path: "/get-started",
        description: "Signup for a 7-day free trial of Agency OS, the agency management platform made by Digital Corvids.",
    },
];

const SERVICE_PAGES = [
    {
        title: "Performance Marketing",
        path: "/services/performance-marketing",
        description: "Amazon, Meta and Google ads planned as one budget, with tracking, weekly optimisation and reports on sales, leads and ROAS.",
    },
    {
        title: "Amazon Ads",
        path: "/services/amazon-ads",
        description:
            "Sponsored Products, Sponsored Brands and display ads (formerly Sponsored Display) management, listing recommendations, and weekly ACoS, TACoS and sales reports. A client's product reached #1 Best Seller in its Amazon category.",
    },
    {
        title: `${ACOS_CALCULATOR.name} (free tool)`,
        path: ACOS_CALCULATOR.path,
        description: ACOS_CALCULATOR.summary,
    },
    {
        title: "Meta Ads",
        path: "/services/meta-ads",
        description: "Facebook and Instagram ads: audiences, Reels and carousel creatives, lead and sales campaigns, and Pixel and Conversions API tracking.",
    },
    {
        title: "SEO Services",
        path: "/services/seo",
        description: "Technical SEO, keyword strategy, content optimization, local SEO, and reporting.",
    },
    {
        title: "AI SEO and GEO",
        path: MARKETING_AI_SEO_PAGE.path,
        description:
            "AI visibility audits, answer-ready content, structured data and citations that help ChatGPT, Gemini, Perplexity and Google's AI get a business right. Placement in AI answers cannot be guaranteed.",
    },
    {
        title: "Web Development",
        path: "/services/web-development",
        description: "Conversion-focused website design, development, UX, technical SEO, and performance.",
    },
    {
        title: "Social Media Marketing",
        path: "/services/social-media-marketing",
        description: "Social strategy, content planning, paid social, community growth, and analytics.",
    },
    {
        title: "Video Production and Ad Films",
        path: "/services/video-production-ad",
        description: "Pre-production, production, editing, ad films, distribution, and performance creative.",
    },
    {
        title: "Influencer Marketing",
        path: "/services/influencer-marketing",
        description: "Creator discovery, campaign planning, collaboration, amplification, and ROI tracking.",
    },
];

function normalizeHost(hostname: string) {
    return hostname.trim().toLowerCase().replace(/^www\./, "");
}

function isSameSiteUrl(value: string) {
    try {
        const candidate = new URL(value);
        const site = new URL(MARKETING_SITE_URL);
        return normalizeHost(candidate.hostname) === normalizeHost(site.hostname);
    } catch {
        return false;
    }
}

function toSiteUrl(path: string) {
    return marketingAbsoluteUrl(path);
}

function getBlogUrl(blog: LlmsBlog) {
    const slug = blog.slug?.trim();
    if (!slug) {
        return "";
    }

    const canonicalUrl = normalizeMarketingCanonicalUrl(blog.canonicalUrl, slug);
    if (canonicalUrl && isSameSiteUrl(canonicalUrl)) {
        return canonicalUrl;
    }

    return toSiteUrl(`/blog/${slug}`);
}

function compactDescription(value?: string, fallback = "") {
    const text = (value || fallback).replace(/\s+/g, " ").trim();
    if (text.length <= 180) {
        return text;
    }

    return `${text.slice(0, 177).replace(/\s+\S*$/, "")}...`;
}

function linkLine(item: { title: string; path?: string; url?: string; description: string }) {
    const url = item.url || toSiteUrl(item.path || "/");
    return `- [${item.title}](${url}): ${item.description}`;
}

async function getPublishedBlogs(limit: number) {
    try {
        await dbConnect();

        return (await Blog.find({
            status: "published",
            slug: { $nin: [...REMOVED_BLOG_SLUGS, ...LEGACY_REDIRECTED_BLOG_SLUGS] },
        })
            .select("title slug shortDescription metaDescription category canonicalUrl updatedAt publishedAt createdAt")
            .sort({ publishedAt: -1, createdAt: -1 })
            .limit(limit)
            .lean()) as LlmsBlog[];
    } catch (error) {
        console.warn("[llms.txt] Failed to load published blogs.", error);
        return [];
    }
}

function renderBlogLines(blogs: LlmsBlog[]) {
    return blogs
        .map((blog) => {
            const title = blog.title?.trim();
            const url = getBlogUrl(blog);
            if (!title || !url) {
                return "";
            }

            const description = compactDescription(
                blog.metaDescription || blog.shortDescription,
                blog.category ? `Digital Corvids ${blog.category} insight.` : "Digital Corvids blog insight.",
            );

            return `- [${title}](${url}): ${description}`;
        })
        .filter(Boolean);
}

async function renderCaseStudyLines() {
    const studies = (await loadCaseStudies()).filter(hasCaseStudyPage);
    if (!studies.length) {
        return [];
    }

    return [
        "## Case Studies",
        ...studies.map((study) =>
            linkLine({
                title: study.headline ? `${study.client}: ${study.headline.value} ${study.headline.label}` : study.client,
                path: `/portfolio/${study.slug}`,
                description: compactDescription(study.summary),
            }),
        ),
        "",
    ];
}

export async function buildMarketingLlmsText({ full = false } = {}) {
    const blogLimit = full ? 50 : 8;
    const blogs = await getPublishedBlogs(blogLimit);
    const blogLines = renderBlogLines(blogs);
    const lines = [
        `# ${MARKETING_SITE_NAME}`,
        "",
        `> ${MARKETING_DEFAULT_DESCRIPTION}`,
        "",
        "Digital Corvids is a digital marketing agency with offices in Jaipur, Rajasthan and Bengaluru, Karnataka, serving businesses that need SEO, paid media, social media marketing, web development, video production, influencer marketing, and practical growth systems.",
        "",
        "This file is a navigation aid for AI assistants and research tools. Respect robots.txt, page metadata, and applicable site terms.",
        "",
        "## Site",
        `- Primary site: ${MARKETING_SITE_URL}`,
        `- Sitemap: ${toSiteUrl("/sitemap.xml")}`,
        `- Robots: ${toSiteUrl("/robots.txt")}`,
        `- Contact email: ${MARKETING_EMAIL}`,
        `- Phone: ${MARKETING_PHONE} or ${MARKETING_PHONE_ALT}`,
        `- Hours: ${MARKETING_HOURS.label}`,
        "- Pricing: monthly plans for SEO, AI SEO, ads, social media and influencer marketing start from ₹49,999 a month; websites and videos are quoted per project.",
        ...MARKETING_OFFICES.map((office) => `- ${office.city} office: ${formatMarketingAddress(office.address)}, India`),
        "",
        "## Offices",
        ...MARKETING_CITY_PAGES.map((page) =>
            linkLine({ title: `${page.city} office (${page.area})`, path: page.path, description: page.intro }),
        ),
        "",
        "## Core Pages",
        ...CORE_PAGES.map(linkLine),
        "",
        "## Services",
        ...SERVICE_PAGES.map(linkLine),
        "",
        "## Industries",
        ...INDUSTRY_PAGES.map(linkLine),
        "",
        "## Products",
        ...PRODUCT_PAGES.map(linkLine),
        "",
        ...(await renderCaseStudyLines()),
        "## Website Templates",
        ...getMarketingTemplates().map((template) =>
            linkLine({
                title: `${template.name}: ${template.title}`,
                path: template.path,
                description: `${template.summary} ${template.pageCount} pages, ${template.priceLabel} USD.`,
            }),
        ),
        "",
        "## Published Insights",
        ...(blogLines.length > 0 ? blogLines : ["- Blog list unavailable right now. Use the main blog index and sitemap."]),
        "",
    ];

    if (full) {
        lines.push(
            "## Best Pages By Intent",
            "- For agency background and trust signals: use About Digital Corvids.",
            "- For service discovery: use Services and the individual service pages.",
            "- For visibility in AI assistants and Google AI Overviews: use AI SEO and GEO.",
            "- For websites and marketing planned by industry (ecommerce, skincare, fashion, jewellery, clinics, hotels): use Industries and its pages.",
            "- For project inquiries: use Contact.",
            "- For ready-made website templates to buy or have customised: use Website Templates.",
            "- For AI-assisted SEO planning and content publishing tools: use zSEO.ai (https://zseo.ai).",
            "- For agency management software with a client portal: use Agency OS (7-day free trial at Get Started).",
            "",
            "## Public Crawling Notes",
            "- Public marketing pages are intended for indexing.",
            "- Dashboard, admin, API, login, trial-expired, and plan-expired areas are private or non-indexable.",
            "- Published blog URLs appear in sitemap.xml when their status is published.",
            "",
        );
    } else {
        lines.push(
            "## More Detail",
            `- [Full LLM context](${toSiteUrl("/llms-full.txt")}): Expanded site map, intent guidance, and more published insights.`,
            "",
        );
    }

    return `${lines.join("\n").trim()}\n`;
}

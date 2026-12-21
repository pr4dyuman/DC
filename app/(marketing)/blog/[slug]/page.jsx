import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock, ChevronDown, Share2 } from "lucide-react";
import { BlogPostAnalyticsTracker } from "@/components/marketing/BlogAnalyticsTrackers";
import { BlogThemeToggle } from "@/components/marketing/blog/BlogThemeToggle";
import dbConnect from "@/lib/marketing-db";
import { BlogStudioPostModel, connectDB as connectPrimaryDb } from "@/lib/mongodb";
import Blog from "@/models/marketing/Blog";
import { checkAuth } from "@/lib/authMiddleware";
import {
  cleanStoredBlogSchema,
  getMarketingBlogTopic,
  isRemovedMarketingBlogSlug,
  replaceAIBloggerReferences,
  rewriteMarketingSiteLinksToRelative,
  rewriteMovedServiceLinks,
  rewriteRetiredMarketingBlogLinks,
} from "@/lib/marketing-blog-cleanup";
import { buildMarketingBlogHtml, stripStandaloneFaqSection } from "@/lib/marketing-blog-content";
import { getMarketingBlogLinks, pickRelatedMarketingBlogLinks } from "@/lib/marketing-blog-links";
import {
  isMarketingBlogPlaceholderImage,
  isRemoteMarketingImageSrc,
  isSvgMarketingImageSrc,
  normalizeMarketingCanonicalUrl,
  normalizeMarketingImageSrc,
  toAbsoluteMarketingImageUrl,
} from "@/lib/marketing-blog-utils";
import {
  getMarketingVerificationMetadata,
  marketingAbsoluteUrl,
} from "@/lib/marketing-seo";
import { sanitizeMarketingBlogHtml } from "@/lib/marketing-blog-sanitize";
import { notFound } from "next/navigation";

// Blog detail pages depend on MongoDB and draft auth checks, so render them at
// request time instead of during Vercel's static prerender step.
export const dynamic = "force-dynamic";


// Sanitized post HTML as readers get it: links to this site are root-relative,
// links to retired posts and moved service pages go straight to their new
// address, and AI Blogger references point at zSEO.ai.
function toPublicPostHtml(html = "", slug = "") {
  return replaceAIBloggerReferences(
    rewriteMovedServiceLinks(
      rewriteRetiredMarketingBlogLinks(rewriteMarketingSiteLinksToRelative(sanitizeMarketingBlogHtml(html)), slug)
    )
  );
}

export const revalidate = 60;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  "https://digitalcorvids.com";
const SITE_NAME = "Digital Corvids";

function getBlogUrl(slug) {
  return `${SITE_URL.replace(/\/+$/, "")}/blog/${slug}`;
}

function getBlogSocialImageUrl(value) {
  const imageUrl = toAbsoluteMarketingImageUrl(value, "/og-image");
  if (!imageUrl) {
    return marketingAbsoluteUrl("/og-image");
  }

  return /^https?:\/\//i.test(imageUrl) ? imageUrl : marketingAbsoluteUrl(imageUrl);
}

function getBlogArticleImageUrl(value) {
  const imageUrl = toAbsoluteMarketingImageUrl(value, "");
  if (!imageUrl) {
    return "";
  }

  return /^https?:\/\//i.test(imageUrl) ? imageUrl : marketingAbsoluteUrl(imageUrl);
}

function stripHtml(value = "") {
  return value
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeFaqItems(items = []) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => ({
      question: typeof item?.question === "string" ? item.question.trim() : "",
      answer: typeof item?.answer === "string" ? item.answer.trim() : "",
    }))
    .filter((item) => item.question && item.answer);
}

function getStoredFaqItems(blog) {
  return normalizeFaqItems(blog?.faqItems);
}

function getExternalSourceHref(source) {
  const rawUrl = typeof source?.url === "string" ? source.url.trim() : "";
  if (!rawUrl) {
    return "";
  }

  try {
    const parsed = new URL(rawUrl);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.toString() : "";
  } catch {
    return "";
  }
}

function contentHasReferenceSection(htmlContent = "") {
  return /<h[2-3][^>]*>\s*(?:sources?|references)\s*<\/h[2-3]>/i.test(htmlContent);
}

function buildEmergencyDescription(blog) {
  const plainText = stripHtml(blog.content || "");
  if (!plainText) {
    return blog.title;
  }

  return plainText.length <= 160
    ? plainText
    : `${plainText.slice(0, 157).trimEnd()}...`;
}

function getBlogDescription(blog) {
  return (
    blog.metaDescription?.trim() ||
    blog.shortDescription?.trim() ||
    buildEmergencyDescription(blog)
  );
}

function getBlogDisplayDescription(blog) {
  return (
    blog.shortDescription?.trim() ||
    blog.metaDescription?.trim() ||
    buildEmergencyDescription(blog)
  );
}

function getBlogKeywords(blog) {
  return blog.metaKeywords
    ? blog.metaKeywords
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];
}

const MARKETING_SERVICE_LINKS = [
  {
    key: "seo",
    title: "SEO Services",
    href: "/services/seo",
    description: "Improve technical SEO, content structure, rankings, and organic visibility.",
    keywords: ["seo", "search engine", "organic", "keyword", "ranking", "content distribution"],
  },
  {
    key: "ai-seo",
    title: "AI SEO & GEO",
    href: "/services/ai-seo",
    description: "Get your business named in ChatGPT, Gemini, Perplexity and Google's AI Overviews.",
    keywords: ["generative engine", "ai overview", "ai search", "ai seo", "llm seo", "answer engine", "shift to geo", "geo playbook"],
  },
  {
    key: "web-development",
    title: "Web Development",
    href: "/services/web-development",
    description: "Build fast, conversion-focused websites and landing pages for campaign traffic.",
    keywords: ["web development", "website", "web design", "landing page", "ecommerce", "e-commerce"],
  },
  {
    // The key stays "ppc" for the overrides below; the page is now
    // Performance Marketing.
    key: "ppc",
    title: "Performance Marketing",
    href: "/services/performance-marketing",
    description: "Amazon, Meta and Google ads planned as one budget and measured on sales and leads.",
    keywords: ["ppc", "paid media", "paid search", "ads", "advertising", "roi", "roas", "media strategy", "performance marketing"],
  },
  {
    key: "amazon-ads",
    title: "Amazon Ads",
    href: "/services/amazon-ads",
    description: "Sponsored Products, Brands and Display campaigns that push products up Amazon's rankings.",
    keywords: ["amazon", "sponsored products", "sponsored brands", "acos", "tacos", "best seller", "marketplace"],
  },
  {
    key: "meta-ads",
    title: "Meta Ads",
    href: "/services/meta-ads",
    description: "Facebook and Instagram ads built on Reels, retargeting and lead forms.",
    keywords: ["meta ads", "facebook ads", "instagram ads", "facebook advertising", "meta pixel", "paid social"],
  },
  {
    key: "social-media-marketing",
    title: "Social Media Marketing",
    href: "/services/social-media-marketing",
    description: "Plan platform-specific social content, campaigns, calendars, and community growth.",
    keywords: ["social media", "instagram", "linkedin", "reels", "carousel", "viral", "content calendar"],
  },
  {
    key: "video-production-ad",
    title: "Video Production Ads",
    href: "/services/video-production-ad",
    description: "Create video, ad films, pre-production systems, and platform-ready creative assets.",
    keywords: ["video", "production", "pre-production", "storytelling", "creative", "youtube"],
  },
  {
    key: "influencer-marketing",
    title: "Influencer Marketing",
    href: "/services/influencer-marketing",
    description: "Build creator partnerships, influencer campaigns, audience trust, and ROI tracking.",
    keywords: ["influencer", "creator", "youtube", "campaign", "brand voice"],
  },
  {
    key: "agency-os",
    title: "Agency OS",
    href: "/agency-os",
    description: "Run your agency's projects, finances, team and client portal in one place, with AI assistance.",
    keywords: ["agency os", "agency operations", "financial intelligence", "manage your company", "company", "workflows"],
  },
  {
    // Added to every post's list below, so it has no keywords to match.
    key: "zseo",
    title: "zSEO.ai",
    href: "https://zseo.ai",
    description: "Plan SEO work, build source-backed content strategy, and review every article before it publishes.",
    keywords: [],
  },
];

const BLOG_SERVICE_LINK_OVERRIDES = {
  // Read by SEO developers, not agency clients: lead with zSEO.ai.
  "10-best-seo-data-apis-technical-guide-to-search-geo-data-tiers": ["zseo", "seo"],
  "2026-social-media-marketing-trends-operationalizing-ai-and-creative": [
    "social-media-marketing",
    "zseo",
    "video-production-ad",
  ],
  "best-seo-agency-in-jaipur-choose-an-ethical-partner": [
    "seo",
    "ai-seo",
    "zseo",
    "web-development",
  ],
  "building-data-driven-ppc-campaigns-the-modern-roi-framework": [
    "ppc",
    "zseo",
    "seo",
    "social-media-marketing",
  ],
  "conversion-funnel-mapping-and-optimization-to-stop-leaks": [
    "ppc",
    "zseo",
    "web-development",
    "social-media-marketing",
  ],
  // The AI search posts lead with the AI SEO page.
  "generative-ai-seo-optimization-benefits-shift-to-geo": ["ai-seo", "seo", "zseo"],
  "how-does-generative-ai-impact-seo-content-creation-loop-guide": ["ai-seo", "zseo", "seo"],
  "how-to-build-a-storytelling-campaign-strategy-the-2026-model": [
    "video-production-ad",
    "influencer-marketing",
    "social-media-marketing",
    "zseo",
  ],
  "how-to-measure-video-production-success-the-performance-framework": [
    "video-production-ad",
    "zseo",
    "ppc",
    "social-media-marketing",
  ],
  "how-to-scale-influencer-content-with-paid-media-playbook": [
    "influencer-marketing",
    "zseo",
    "meta-ads",
    "social-media-marketing",
  ],
  "influencer-marketing-strategy-that-drives-results-5-step-guide": [
    "influencer-marketing",
    "zseo",
    "social-media-marketing",
    "video-production-ad",
  ],
  "influencer-marketing-attribution-models-beyond-promo-codes": [
    "influencer-marketing",
    "zseo",
    "ppc",
    "seo",
  ],
  "is-ai-generated-content-good-for-seo-the-strategic-playbook": ["seo", "ai-seo", "zseo"],
  "scaling-performance-influencer-marketing-with-paid-media-allowlisting": [
    "influencer-marketing",
    "zseo",
    "meta-ads",
    "social-media-marketing",
  ],
  "what-is-included-in-ppc-advertising-services-the-video-edge": [
    "ppc",
    "zseo",
    "video-production-ad",
    "seo",
  ],
};

function uniqueServiceKeys(keys = []) {
  return [...new Set(keys.filter(Boolean))];
}

function getRelatedServiceLinks(blog) {
  const serviceByKey = new Map(MARKETING_SERVICE_LINKS.map((service) => [service.key, service]));
  const explicitKeys = BLOG_SERVICE_LINK_OVERRIDES[blog.slug] || [];
  const searchText = [
    blog.slug,
    blog.title,
    blog.category,
    blog.shortDescription,
    blog.metaDescription,
    blog.metaKeywords,
    stripHtml(blog.content || "").slice(0, 3000),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const matchedKeys = MARKETING_SERVICE_LINKS.filter((service) =>
    service.keywords.some((keyword) => searchText.includes(keyword))
  ).map((service) => service.key);

  return uniqueServiceKeys([...explicitKeys, ...matchedKeys, "zseo"])
    .map((key) => serviceByKey.get(key))
    .filter(Boolean)
    .slice(0, 4);
}

function getReadTimeLabel(content = "") {
  const plainText = stripHtml(content);
  return `${Math.max(
    1,
    Math.ceil(plainText.split(/\s+/).filter(Boolean).length / 200)
  )} min read`;
}

function extractHeadingsFromHtml(htmlContent = "") {
  if (!htmlContent) {
    return [];
  }

  const headings = [];
  const regex = /<h([2-3])[^>]*>(.*?)<\/h[2-3]>/gi;
  let match;
  let index = 0;

  while ((match = regex.exec(htmlContent)) !== null) {
    const level = Number.parseInt(match[1], 10);
    const text = stripHtml(match[2]);

    if (!text) {
      continue;
    }

    headings.push({
      id: `heading-${index}`,
      level,
      text,
    });
    index += 1;
  }

  return headings;
}

function addHeadingIdsToHtml(htmlContent = "", headings = []) {
  if (!htmlContent || headings.length === 0) {
    return htmlContent;
  }

  const matches = [...htmlContent.matchAll(/<h([2-3])[^>]*>(.*?)<\/h[2-3]>/gi)];
  let result = htmlContent;

  for (let index = matches.length - 1; index >= 0; index -= 1) {
    const match = matches[index];
    const level = match[1];
    const innerHtml = match[2];
    const headingId = headings[index]?.id;

    if (!headingId) {
      continue;
    }

    result = result.replace(match[0], `<h${level} id="${headingId}">${innerHtml}</h${level}>`);
  }

  return result;
}

function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function preferBlogPostingSchemaType(value) {
  if (Array.isArray(value)) {
    return value.map(preferBlogPostingSchemaType);
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  const type = value["@type"];
  const normalizedType =
    type === "Article"
      ? "BlogPosting"
      : Array.isArray(type)
        ? type.map((item) => (item === "Article" ? "BlogPosting" : item))
        : type;

  return {
    ...value,
    ...(normalizedType ? { "@type": normalizedType } : {}),
  };
}

function buildFallbackSchemaMarkup(blog) {
  const canonicalUrl =
    normalizeMarketingCanonicalUrl(blog.canonicalUrl, blog.slug) || getBlogUrl(blog.slug);
  const imageUrl = getBlogArticleImageUrl(blog.image);
  const description = getBlogDescription(blog);
  const publishedAt = blog.publishedAt || blog.createdAt;
  const updatedAt = blog.updatedAt || publishedAt;
  const storedFaqItems = getStoredFaqItems(blog);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.metaTitle || blog.title,
    description,
    image: imageUrl
      ? [
          {
            "@type": "ImageObject",
            url: imageUrl,
            caption: blog.imageAlt || blog.title,
          },
        ]
      : undefined,
    datePublished: publishedAt,
    dateModified: updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    author: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    keywords: blog.metaKeywords || undefined,
    articleSection: blog.category || "INSIGHTS",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL.replace(/\/+$/, "")}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: blog.title,
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema =
    storedFaqItems.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: storedFaqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return serializeJsonLd([articleSchema, breadcrumbSchema, faqSchema].filter(Boolean));
}

function resolveSchemaMarkup(blog) {
  if (blog.schemaMarkup?.trim()) {
    try {
      return serializeJsonLd(
        cleanStoredBlogSchema(
          preferBlogPostingSchemaType(JSON.parse(blog.schemaMarkup)),
          blog.category || "Insights",
          SITE_NAME,
        ),
      );
    } catch {
      return buildFallbackSchemaMarkup(blog);
    }
  }

  return buildFallbackSchemaMarkup(blog);
}

function getResolvedBlogSeo(blog) {
  const canonicalUrl =
    normalizeMarketingCanonicalUrl(blog.canonicalUrl, blog.slug) || getBlogUrl(blog.slug);
  const title = blog.metaTitle?.trim() || `${blog.title} | ${SITE_NAME}`;
  const description = getBlogDescription(blog);
  const displayDescription = getBlogDisplayDescription(blog);
  const imageUrl = getBlogSocialImageUrl(blog.image);
  const imageAlt = blog.imageAlt?.trim() || blog.title;
  const keywords = getBlogKeywords(blog);
  const publishedAt = blog.publishedAt || blog.createdAt;
  const updatedAt = blog.updatedAt || publishedAt;
  const schemaMarkup = resolveSchemaMarkup(blog);

  return {
    canonicalUrl,
    title,
    description,
    displayDescription,
    imageUrl,
    imageAlt,
    keywords,
    publishedAt,
    updatedAt,
    schemaMarkup,
  };
}

function toIsoDate(value, fallback) {
  const candidate = value ?? fallback;
  if (!candidate) {
    return undefined;
  }

  const parsed = candidate instanceof Date ? candidate : new Date(candidate);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

async function canViewDraftBlog() {
  try {
    const auth = await checkAuth();
    return auth.authorized === true;
  } catch (error) {
    console.warn("[Blog Page] Marketing admin auth check failed, falling back to public mode.", error);
    return false;
  }
}

async function getBlog(slug) {
  if (isRemovedMarketingBlogSlug(slug)) {
    return null;
  }

  try {
    await dbConnect();
    const isAdmin = await canViewDraftBlog();

    let blog = await Blog.findOne(
      isAdmin ? { slug } : { slug, status: "published" }
    ).lean();

    if (!blog && /^[0-9a-fA-F]{24}$/.test(slug)) {
      blog = await Blog.findOne(
        isAdmin ? { _id: slug } : { _id: slug, status: "published" }
      ).lean();
    }

    if (!blog) {
      return null;
    }

    let resolvedExternalSources = Array.isArray(blog.externalSources) ? blog.externalSources : [];
    if (resolvedExternalSources.length === 0 && typeof blog.sourcePostId === "string" && blog.sourcePostId.trim()) {
      try {
        await connectPrimaryDb();
        const sourcePost = await BlogStudioPostModel.findOne({ id: blog.sourcePostId.trim() })
          .select("externalSources")
          .lean();
        resolvedExternalSources = Array.isArray(sourcePost?.externalSources) ? sourcePost.externalSources : [];
      } catch (sourceError) {
        console.warn("[Blog Page] Failed to hydrate external sources from AI Blogger post:", blog.sourcePostId, sourceError);
      }
    }

    // Serialize MongoDB ObjectId fields to plain strings to prevent
    // React Server Component serialization failures in production.
    const serializeInternalLinks = (links) => {
      if (!Array.isArray(links)) return [];
      return links.map((link) => ({
        ...link,
        _id: link._id ? link._id.toString() : undefined,
      }));
    };

    const serializeExternalSources = (sources) => {
      if (!Array.isArray(sources)) return [];
      return sources.map((source) => ({
        ...source,
        _id: source._id ? source._id.toString() : undefined,
      }));
    };

    return {
      ...blog,
      _id: blog._id.toString(),
      // The topic, so the label matches the blog's filters.
      category: getMarketingBlogTopic(blog),
      // Without an image the page falls back to /og-image for social cards
      // and leaves the image out of the article schema.
      image: isMarketingBlogPlaceholderImage(blog.image) ? "" : normalizeMarketingImageSrc(blog.image, ""),
      canonicalUrl: normalizeMarketingCanonicalUrl(blog.canonicalUrl, blog.slug),
      publishedAt: toIsoDate(blog.publishedAt),
      createdAt: toIsoDate(blog.createdAt) || new Date().toISOString(),
      updatedAt: toIsoDate(blog.updatedAt, blog.createdAt) || new Date().toISOString(),
      internalLinks: serializeInternalLinks(blog.internalLinks),
      externalSources: serializeExternalSources(resolvedExternalSources),
      faqItems: Array.isArray(blog.faqItems)
        ? blog.faqItems.map((item) => ({ ...item, _id: item._id ? item._id.toString() : undefined }))
        : [],
      peopleAlsoAsk: Array.isArray(blog.peopleAlsoAsk) ? blog.peopleAlsoAsk : [],
    };
  } catch (error) {
    console.error("[Blog Page] Failed to fetch blog:", slug, error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  try {
    const resolvedParams = await params;
    const blog = await getBlog(resolvedParams.slug);

    if (!blog) {
      return { title: "Not Found" };
    }

    const seo = getResolvedBlogSeo(blog);

    return {
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords.length > 0 ? seo.keywords : undefined,
      verification: getMarketingVerificationMetadata(),
      alternates: {
        canonical: seo.canonicalUrl,
      },
      robots: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
      openGraph: {
        type: "article",
        url: seo.canonicalUrl,
        title: seo.title,
        description: seo.description,
        publishedTime: seo.publishedAt,
        modifiedTime: seo.updatedAt,
        authors: [SITE_NAME],
        section: blog.category || "Insights",
        siteName: SITE_NAME,
        tags: seo.keywords.length > 0 ? seo.keywords : undefined,
        images: [
          {
            url: seo.imageUrl,
            // Only the default /og-image is known to be 1200x630; a post's own
            // image keeps its real size (Content Studio images are square).
            ...(blog.image ? {} : { width: 1200, height: 630 }),
            alt: seo.imageAlt,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: seo.title,
        description: seo.description,
        images: [seo.imageUrl],
      },
    };
  } catch (error) {
    console.error("[Blog Page] generateMetadata failed:", error);
    return {
      title: `${SITE_NAME} | Blog`,
      description: "Read our latest insights and articles.",
    };
  }
}

export default async function BlogPost({ params }) {
  const resolvedParams = await params;
  const [post, blogLinks] = await Promise.all([
    getBlog(resolvedParams.slug),
    getMarketingBlogLinks(),
  ]);

  if (!post) {
    notFound();
  }

  const seo = getResolvedBlogSeo(post);
  const category = post.category || "INSIGHTS";
  const author = SITE_NAME;
  const dateStr = new Date(seo.publishedAt || post.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const faqItems = getStoredFaqItems(post);
  const renderedContent = buildMarketingBlogHtml(post.content, {
    internalLinks: post.internalLinks,
    siteUrl: SITE_URL,
    externalSources: post.externalSources,
  });
  const visibleSources = contentHasReferenceSection(renderedContent)
    ? []
    : (post.externalSources || [])
        .map((source) => ({
          href: getExternalSourceHref(source),
          title: source?.title?.trim() || source?.domain?.trim() || "Source",
          domain: source?.domain?.trim() || "",
        }))
        .filter((source) => source.href && source.title)
        .slice(0, 6);
  const contentWithoutInlineFaq = faqItems.length > 0
    ? stripStandaloneFaqSection(renderedContent)
    : renderedContent;
  const headings = extractHeadingsFromHtml(contentWithoutInlineFaq);
  const shouldShowToc = headings.length >= 2;
  const contentWithHeadingIds = shouldShowToc
    ? addHeadingIdsToHtml(contentWithoutInlineFaq, headings)
    : contentWithoutInlineFaq;
  const sanitizedContent = toPublicPostHtml(contentWithHeadingIds, post.slug);
  const readTime = getReadTimeLabel(contentWithoutInlineFaq || post.content);
  const relatedServiceLinks = getRelatedServiceLinks(post);
  const relatedPosts = pickRelatedMarketingBlogLinks(blogLinks, post);

  const heroImageSrc = normalizeMarketingImageSrc(post.image, "");
  const showImage = Boolean(heroImageSrc);
  const useNativeHeroImage = isRemoteMarketingImageSrc(heroImageSrc);
  const isSvgHeroImage = isSvgMarketingImageSrc(heroImageSrc);

  const shareUrl = encodeURIComponent(seo.canonicalUrl);
  const shareTitle = encodeURIComponent(post.title);
  const shareLinks = [
    {
      name: "Twitter / X",
      href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`,
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.745l7.733-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
        </svg>
      ),
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--blog-bg)] font-sans text-[var(--blog-text)] selection:bg-[var(--blog-accent)] selection:text-[var(--blog-accent-ink)]">
      <BlogPostAnalyticsTracker slug={post.slug} category={category} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: seo.schemaMarkup }} />

      <article>
        {/* ── Wide article shell ── */}
        <div className="relative pt-8 sm:pt-12 lg:pt-16">
          <div className="mx-auto w-full max-w-[var(--site-frame)] px-[var(--site-gutter)]">
            {/* ── Article header ── */}
            <header className="-mx-[var(--site-gutter)] mb-6 border-y border-[var(--blog-border)] bg-[var(--blog-surface)] px-[var(--site-gutter)] py-7 shadow-[var(--blog-shadow)] sm:mx-0 sm:rounded-2xl sm:border sm:p-8 lg:p-10 xl:p-12">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/blog"
                  className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--blog-muted)] transition-colors hover:text-[var(--blog-link)]"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  All Articles
                </Link>

                <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
                  <span className="inline-flex items-center rounded-full border border-[var(--blog-border)] bg-[var(--blog-surface-muted)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--blog-link)] sm:px-4">
                    {category}
                  </span>
                  <BlogThemeToggle />
                </div>
              </div>

              {/* The featured image keeps its own shape (Content Studio images
                  are square), next to the title on wide screens and above it
                  on small ones. */}
              <div
                className={
                  showImage
                    ? "grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] xl:grid-cols-[minmax(0,1fr)_minmax(320px,440px)] xl:gap-12"
                    : undefined
                }
              >
                <div className="min-w-0">
                  <h1
                    className={`mb-6 text-balance font-sans text-3xl font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--blog-heading)] sm:text-5xl ${
                      showImage ? "xl:text-[3.5rem] 2xl:text-[4rem]" : "lg:text-6xl xl:text-[4.5rem]"
                    }`}
                  >
                    {post.title}
                  </h1>

                  <p
                    className={`mb-8 w-full text-lg leading-8 text-[var(--blog-text)] sm:text-xl sm:leading-9 ${
                      showImage ? "" : "lg:text-2xl lg:leading-10"
                    }`}
                  >
                    {seo.displayDescription}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[var(--blog-border)] pt-6 text-sm text-[var(--blog-muted)]">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--blog-border)] bg-[var(--blog-surface-muted)]">
                        <User className="h-4 w-4 text-[var(--blog-link)]" />
                      </span>
                      <span className="font-semibold text-[var(--blog-text)]">{author}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--blog-border)] bg-[var(--blog-surface-muted)]">
                        <Calendar className="h-4 w-4 text-[var(--blog-link)]" />
                      </span>
                      <span>{dateStr}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--blog-border)] bg-[var(--blog-surface-muted)]">
                        <Clock className="h-4 w-4 text-[var(--blog-link)]" />
                      </span>
                      <span>{readTime}</span>
                    </div>
                  </div>
                </div>

                {showImage ? (
                  <figure className="order-first m-0 w-full max-w-[440px] justify-self-center lg:order-none lg:max-w-none">
                    <div className="relative aspect-square overflow-hidden rounded-2xl border border-[var(--blog-border)] bg-[var(--blog-surface-muted)]">
                      {useNativeHeroImage ? (
                        <img
                          src={heroImageSrc}
                          alt={seo.imageAlt}
                          fetchPriority="high"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-contain"
                        />
                      ) : (
                        <Image
                          src={heroImageSrc}
                          alt={seo.imageAlt}
                          fill
                          sizes="(min-width: 1280px) 440px, (min-width: 1024px) 340px, (min-width: 480px) 440px, 100vw"
                          className="object-contain"
                          priority
                          unoptimized={isSvgHeroImage}
                        />
                      )}
                    </div>
                  </figure>
                ) : null}
              </div>
            </header>

            <div className="flex items-start gap-8 xl:gap-10 2xl:gap-12">
              {/* ── Desktop TOC ── */}
              {shouldShowToc && (
                <aside className="sticky top-8 hidden w-72 shrink-0 xl:block">
                  <div className="rounded-2xl border border-[var(--blog-border)] bg-[var(--blog-surface)] p-6 shadow-[var(--blog-shadow)]">
                    <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--blog-link)]">
                      On This Page
                    </p>
                    <nav className="space-y-1">
                      {headings.map((heading) => (
                        <a
                          key={heading.id}
                          href={`#${heading.id}`}
                          data-blog-analytics="toc"
                          className={`block rounded-lg px-3 py-2 transition-colors hover:bg-[var(--blog-surface-muted)] hover:text-[var(--blog-link)] ${
                            heading.level === 2
                              ? "text-sm font-semibold text-[var(--blog-text)]"
                              : "ml-3 text-xs text-[var(--blog-muted)]"
                          }`}
                        >
                          {heading.text}
                        </a>
                      ))}
                    </nav>
                  </div>
                </aside>
              )}

              <div className="min-w-0 flex-1">
                {/* Collapsible TOC below desktop */}
                {shouldShowToc && (
                  <details className="group -mx-[var(--site-gutter)] mb-6 overflow-hidden border-y border-[var(--blog-border)] bg-[var(--blog-surface)] sm:mx-0 sm:rounded-2xl sm:border xl:hidden">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 px-[var(--site-gutter)] py-4 transition-colors hover:bg-[var(--blog-surface-muted)] sm:px-6">
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--blog-link)]">
                        On This Page
                      </span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-[var(--blog-muted)] transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="border-t border-[var(--blog-border)] px-[var(--site-gutter)] py-4 sm:px-6">
                      <nav className="space-y-1">
                        {headings.map((heading) => (
                          <a
                            key={heading.id}
                            href={`#${heading.id}`}
                            data-blog-analytics="toc"
                            className={`flex min-h-11 items-center py-2 transition-colors hover:text-[var(--blog-link)] ${
                              heading.level === 2
                                ? "text-sm font-semibold text-[var(--blog-text)]"
                                : "ml-4 text-xs text-[var(--blog-muted)]"
                            }`}
                          >
                            {heading.text}
                          </a>
                        ))}
                      </nav>
                    </div>
                  </details>
                )}

                {/* ── Article Body ── */}
                <div className="-mx-[var(--site-gutter)] mb-6 border-y border-[var(--blog-border)] bg-[var(--blog-surface)] px-[var(--site-gutter)] py-8 sm:mx-0 sm:rounded-2xl sm:border sm:p-8 lg:p-10 2xl:p-14">
                  <div
                    className="blog-prose"
                    dangerouslySetInnerHTML={{ __html: sanitizedContent }}
                  />
                </div>

                {relatedServiceLinks.length > 0 && (
                  <section className="-mx-[var(--site-gutter)] mb-6 border-y border-[var(--blog-border)] bg-[var(--blog-surface)] px-[var(--site-gutter)] py-7 sm:mx-0 sm:rounded-2xl sm:border sm:p-8">
                    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--blog-link)]">
                      Related Services
                    </p>
                    <h2 className="mb-3 font-sans text-2xl font-bold tracking-tight text-[var(--blog-heading)] sm:text-3xl">
                      Turn This Strategy Into Execution
                    </h2>
                    <p className="mb-6 text-sm leading-6 text-[var(--blog-muted)] sm:text-base">
                      Explore the Digital Corvids services that connect most directly with this article.
                    </p>
                    <div className="divide-y divide-[var(--blog-border)] border-y border-[var(--blog-border)]">
                      {relatedServiceLinks.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          data-blog-analytics="related-service"
                          className="group block px-1 py-5 transition-colors hover:bg-[var(--blog-surface-muted)] sm:px-3"
                        >
                          <span className="block text-base font-bold text-[var(--blog-heading)] transition-colors group-hover:text-[var(--blog-link)]">
                            {service.title}
                          </span>
                          <span className="mt-1.5 block text-sm leading-6 text-[var(--blog-muted)]">
                            {service.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                {visibleSources.length > 0 && (
                  <section className="-mx-[var(--site-gutter)] mb-6 border-y border-[var(--blog-border)] bg-[var(--blog-surface)] px-[var(--site-gutter)] py-7 sm:mx-0 sm:rounded-2xl sm:border sm:p-8">
                    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--blog-link)]">
                      Sources
                    </p>
                    <h2 className="mb-5 font-sans text-2xl font-bold tracking-tight text-[var(--blog-heading)] sm:text-3xl">
                      Research References
                    </h2>
                    <ol className="space-y-3">
                      {visibleSources.map((source, index) => (
                        <li key={`${source.href}-${index}`} className="text-sm leading-6 text-[var(--blog-text)]">
                          <a
                            href={source.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-blog-analytics="source"
                            className="font-semibold text-[var(--blog-link)] underline decoration-[var(--blog-border)] underline-offset-4 transition-colors hover:decoration-[var(--blog-link)]"
                          >
                            {source.title}
                          </a>
                          {source.domain ? (
                            <span className="ml-2 text-[var(--blog-muted)]">({source.domain})</span>
                          ) : null}
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {/* FAQ Section */}
                {faqItems.length > 0 && (
                  <section className="-mx-[var(--site-gutter)] mb-6 overflow-hidden border-y border-[var(--blog-border)] bg-[var(--blog-surface)] sm:mx-0 sm:rounded-2xl sm:border">
                    <div className="px-[var(--site-gutter)] pb-4 pt-7 sm:px-8 sm:pt-8">
                      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--blog-link)]">
                        FAQ
                      </p>
                      <h2 className="font-sans text-2xl font-bold tracking-tight text-[var(--blog-heading)] sm:text-3xl">
                        Frequently Asked Questions
                      </h2>
                    </div>
                    <div className="space-y-3 px-[var(--site-gutter)] pb-7 sm:px-8 sm:pb-8">
                      {faqItems.map((item, index) => (
                        <details
                          key={`faq-${index}`}
                          className="group overflow-hidden rounded-xl border border-[var(--blog-border)] bg-[var(--blog-surface-muted)] transition-colors hover:border-[var(--blog-accent)]"
                          open={index === 0}
                        >
                          <summary
                            className="flex cursor-pointer items-start justify-between gap-4 p-5 transition-colors hover:bg-[var(--blog-surface)]"
                            data-blog-faq-toggle="true"
                            data-blog-faq-position={index + 1}
                          >
                            <span className="font-sans text-base font-bold leading-snug text-[var(--blog-heading)]">
                              {item.question}
                            </span>
                            <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blog-link)] transition-transform group-open:rotate-180" />
                          </summary>
                          <div
                            className="blog-prose blog-prose-sm border-t border-[var(--blog-border)] px-5 pb-5 pt-4"
                            dangerouslySetInnerHTML={{
                              __html: toPublicPostHtml(
                                buildMarketingBlogHtml(item.answer, { siteUrl: SITE_URL }),
                                post.slug
                              ),
                            }}
                          />
                        </details>
                      ))}
                    </div>
                  </section>
                )}

                {relatedPosts.length > 0 && (
                  <section className="-mx-[var(--site-gutter)] mb-6 border-y border-[var(--blog-border)] bg-[var(--blog-surface)] px-[var(--site-gutter)] py-7 sm:mx-0 sm:rounded-2xl sm:border sm:p-8">
                    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--blog-link)]">
                      Related Articles
                    </p>
                    <h2 className="mb-6 font-sans text-2xl font-bold tracking-tight text-[var(--blog-heading)] sm:text-3xl">
                      Keep Reading
                    </h2>
                    <div className="divide-y divide-[var(--blog-border)] border-y border-[var(--blog-border)]">
                      {relatedPosts.map((related) => (
                        <Link
                          key={related.href}
                          href={related.href}
                          data-blog-analytics="related-post"
                          className="group block px-1 py-5 transition-colors hover:bg-[var(--blog-surface-muted)] sm:px-3"
                        >
                          <span className="block text-base font-bold text-[var(--blog-heading)] transition-colors group-hover:text-[var(--blog-link)]">
                            {related.title}
                          </span>
                          {related.description ? (
                            <span className="mt-1.5 block text-sm leading-6 text-[var(--blog-muted)]">
                              {related.description}
                            </span>
                          ) : null}
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                {/* Share Section */}
                <section className="-mx-[var(--site-gutter)] border-y border-[var(--blog-border)] bg-[var(--blog-surface)] px-[var(--site-gutter)] py-6 sm:mx-0 sm:rounded-2xl sm:border sm:p-8">
                  <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--blog-accent)] text-[var(--blog-accent-ink)]">
                        <Share2 className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-sans text-lg font-bold text-[var(--blog-heading)]">Share this article</p>
                        <p className="mt-0.5 text-xs text-[var(--blog-muted)]">Spread the knowledge</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {shareLinks.map((platform) => (
                        <a
                          key={platform.name}
                          href={platform.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Share on ${platform.name}`}
                          data-blog-analytics="share"
                          data-share-platform={platform.name}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-[var(--blog-border)] px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-[var(--blog-text)] transition-colors hover:border-[var(--blog-accent)] hover:bg-[var(--blog-accent)] hover:text-[var(--blog-accent-ink)]"
                        >
                          {platform.icon}
                          <span className="hidden sm:inline">{platform.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </section>

                <div className="mt-8 text-center">
                  <Link
                    href="/blog"
                    className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--blog-muted)] transition-colors hover:text-[var(--blog-link)]"
                  >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to all articles
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pb-16 sm:pb-20" />
      </article>
    </main>
  );
}

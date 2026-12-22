import {
    MARKETING_SAMPLE_CASE_STUDIES,
    MARKETING_SAMPLE_PREVIEW_ORDER,
} from "@/lib/marketing-portfolio-samples";

/**
 * Portfolio case studies for /portfolio, /portfolio/<slug> and the service pages.
 *
 * Case studies are edited in Super Admin → Case Studies and read through
 * lib/marketing-portfolio-store.ts. The ones in this file and the samples
 * (lib/marketing-portfolio-samples.ts) are built in: the site shows them until
 * case studies are set up in Super Admin, and new drafts start from them.
 *
 * Only `status: "published"` entries appear on the public site as client work.
 * Until a service has one, its sample stands in, marked "Example" (see
 * getServiceExamples). Drafts appear only on the noindex preview at
 * /portfolio/preview. Publish real results only, with the client's permission.
 * See doc/portfolio-case-studies.md.
 */

export type PortfolioServiceId = "web" | "app" | "seo" | "social" | "ads" | "video" | "influencer" | "branding";

export type PortfolioService = {
    id: PortfolioServiceId;
    label: string;
    href: string | null;
    description: string;
};

export const PORTFOLIO_SERVICES: PortfolioService[] = [
    {
        id: "web",
        label: "Websites",
        href: "/services/web-development",
        description: "Business sites, online stores and landing pages built to convert.",
    },
    {
        id: "app",
        label: "Web apps",
        href: "/services/web-development",
        description: "Products and internal tools that run in the browser.",
    },
    {
        id: "seo",
        label: "SEO",
        href: "/services/seo",
        description: "Rankings, organic traffic and enquiries from search.",
    },
    {
        id: "social",
        label: "Social media",
        href: "/services/social-media-marketing",
        description: "Content, community and steady growth on social platforms.",
    },
    {
        id: "ads",
        label: "Ads",
        href: "/services/performance-marketing",
        description: "Amazon, Meta and Google campaigns measured on sales, leads and cost.",
    },
    {
        id: "video",
        label: "Video",
        href: "/services/video-production-ad",
        description: "Ad films, reels and launch videos made to be watched.",
    },
    {
        id: "influencer",
        label: "Influencer",
        href: "/services/influencer-marketing",
        description: "Creator campaigns tracked through to sales and sign-ups.",
    },
    {
        id: "branding",
        label: "Branding",
        href: null,
        description: "Logos, colours and brand systems that hold together.",
    },
];

export type PortfolioImage = { src: string; width: number; height: number; alt: string };

export type PortfolioKpi = { value: string; label: string };

export type WebsiteProof = {
    type: "website";
    projectType: string;
    status: string;
    urlLabel: string;
    video: string;
    poster: PortfolioImage;
};

export type SeoProof = {
    type: "seo";
    metric: string;
    points: Array<{ label: string; value: number }>;
    startIndex?: number;
    startLabel?: string;
    /**
     * A Search Console style report for the case study page: first and last
     * month figures, impressions to plot beside the clicks, and numbered
     * markers that match the story's steps.
     */
    report?: {
        title: string;
        metrics: Array<{ label: string; before: string; after: string }>;
        impressions: Array<{ label: string; value: number }>;
        markers?: Array<{ index: number; label: string }>;
    };
    keywords?: Array<{ term: string; before: number | null; after: number }>;
    serp?: { siteName: string; url: string; title: string; description: string; position: number };
};

export type SocialProof = {
    type: "social";
    platform: string;
    handle: string;
    /** Name, bio lines and button shown in the large phone view. */
    profile?: { name: string; bio: string[]; action?: string };
    avatar: PortfolioImage;
    posts: PortfolioImage[];
    profileStats: Array<{ label: string; value: string }>;
    growth: { label: string; points: Array<{ label: string; value: number }> };
};

export type AdsProof = {
    type: "ads";
    platform: string;
    ad: { siteName: string; url: string; headline: string; description: string; sitelinks?: string[] };
    comparisons: Array<{
        label: string;
        before: number;
        after: number;
        format: "inr" | "number" | "percent" | "multiplier";
        lowerIsBetter?: boolean;
    }>;
};

export type VideoProof = {
    type: "video";
    title: string;
    duration: string;
    poster: PortfolioImage;
    video?: string;
    stills: PortfolioImage[];
    channels: string[];
};

export type InfluencerProof = {
    type: "influencer";
    creators: Array<{ name: string; handle: string; followers: string; initials: string }>;
    content: Array<PortfolioImage & { handle: string }>;
};

export type BrandingProof = {
    type: "branding";
    before?: PortfolioImage;
    after: PortfolioImage;
    palette: Array<{ name: string; hex: string }>;
    applications: PortfolioImage[];
};

export type PortfolioProof = WebsiteProof | SeoProof | SocialProof | AdsProof | VideoProof | InfluencerProof | BrandingProof;

type Series = Array<{ label: string; value: number }>;

/**
 * Extra visuals for a case study page, shown under the main proof in this
 * order. `wide` spans the full width on large screens; the rest pair up.
 * Each type is drawn by components/marketing/portfolio/insights.
 */
export type PortfolioInsight = { title: string; note?: string; wide?: boolean } & (
    | {
          type: "search-results";
          query: string;
          position: number;
          result: { siteName: string; url: string; title: string; description: string };
          mapPack?: { name: string; rating: number; reviews: number; detail: string };
          /** Show the result as a paid ad at the top instead of an organic result. */
          ad?: { sitelinks?: string[]; call?: string };
      }
    | {
          type: "rank-movement";
          keywords: Array<{ term: string; before: number | null; after: number; volume?: string }>;
      }
    | { type: "score-rings"; scores: Array<{ label: string; before: number; after: number }> }
    | {
          type: "message-inbox";
          messages: Array<{ from: string; text: string; time: string; reply: string }>;
          summary: Array<{ label: string; value: string }>;
      }
    | {
          type: "post-stats";
          image: PortfolioImage;
          caption: string;
          headline: PortfolioKpi;
          stats: PortfolioKpi[];
      }
    | { type: "bars"; bars: Series; prefix?: string; suffix?: string }
    | {
          type: "weekly-combo";
          labels: string[];
          bars: { label: string; values: number[] };
          line: { label: string; values: number[]; prefix?: string };
      }
    | { type: "funnel"; stages: Array<{ label: string; value: number }> }
    | {
          type: "landing-page";
          url: string;
          eyebrow: string;
          heading: string;
          price: string;
          points: string[];
          fields: string[];
          cta: string;
      }
    | {
          type: "retention";
          points: Array<{ second: number; percent: number }>;
          hook: { until: number; label: string };
      }
    | {
          type: "cuts";
          versions: Array<{ label: string; ratio: "16:9" | "9:16" | "1:1"; image: PortfolioImage; use: string }>;
      }
    | { type: "split"; total: string; parts: Series }
    | {
          type: "creator-leaderboard";
          creators: Array<{ handle: string; initials: string; followers: number; code: string; signups: number }>;
      }
    | {
          type: "logo-versions";
          name: string;
          monogram: string;
          tagline: string;
          colors: { dark: string; mid: string; accent: string; light: string };
      }
    | {
          type: "type-specimen";
          faces: Array<{ name: string; role: string; family: "display" | "text"; sample: string }>;
      }
);

export type PortfolioCaseStudy = {
    slug: string;
    /** published: on the public site. sample: stands in there as an example until its service has a published one. draft: only on the noindex preview. */
    status: "published" | "sample" | "draft";
    client: string;
    industry: string;
    location?: string;
    /** The first service is the main one: it sets the card's filter, label and proof. */
    services: PortfolioServiceId[];
    period?: string;
    /** Featured case studies span the full width of the portfolio grid. */
    featured?: boolean;
    /** The one number that matters. Headline values use digits with + − % × k M; put currency in the label. */
    headline?: PortfolioKpi;
    summary: string;
    kpis?: PortfolioKpi[];
    scope?: string[];
    proof: PortfolioProof;
    live?: { url: string; label: string };
    /** Adding a story gives the case study its own page. */
    story?: {
        challenge: string;
        /** `when` is a short date for the step, such as "Mar 2026" or "Week 2". */
        steps: Array<{ title: string; text: string; when?: string }>;
        result: string;
        source?: string;
    };
    testimonial?: { quote: string; name: string; role: string };
    /** Extra visuals for the case study page. */
    insights?: PortfolioInsight[];
};

/** Which proof each main service uses. */
export const PROOF_TYPE_FOR_SERVICE: Record<PortfolioServiceId, PortfolioProof["type"]> = {
    web: "website",
    app: "website",
    seo: "seo",
    social: "social",
    ads: "ads",
    video: "video",
    influencer: "influencer",
    branding: "branding",
};

const PUBLISHED_CASE_STUDIES: PortfolioCaseStudy[] = [
    {
        slug: "ezyprep",
        status: "published",
        client: "EzyPrep",
        industry: "AI production SaaS",
        services: ["app"],
        featured: true,
        summary:
            "A production planning workspace for script breakdowns, scheduling, reports, shot lists, call sheets and film-prep handoffs.",
        scope: ["SaaS Product", "AI Workflow", "Script Editor", "Production Planning"],
        proof: {
            type: "website",
            projectType: "SaaS Web App",
            status: "Live App",
            urlLabel: "ezyprep.onrender.com/editor/demo/script",
            video: "/portfolio/ezyprep-demo-script.webm?v=20260610-demo-tabs",
            poster: {
                src: "/portfolio/ezyprep-demo-script-poster.jpg",
                width: 1440,
                height: 900,
                alt: "EzyPrep script editor with a production schedule",
            },
        },
        live: { url: "https://ezyprep.onrender.com/", label: "Visit live app" },
    },
    {
        slug: "drifting-wood",
        status: "published",
        client: "Drifting Wood",
        industry: "Furniture e-commerce",
        services: ["web"],
        summary:
            "An online furniture store. Shoppers browse by collection, check the details on each product page and buy.",
        scope: ["E-commerce", "Web Design", "Development", "Product Catalogue"],
        proof: {
            type: "website",
            projectType: "E-commerce Website",
            status: "Live Website",
            urlLabel: "driftingwood.in",
            video: "/portfolio/drifting-wood-website.webm?v=20260610-shop-collection",
            poster: {
                src: "/portfolio/drifting-wood-website-poster.jpg",
                width: 1280,
                height: 800,
                alt: "Drifting Wood home page with a bed collection banner",
            },
        },
        live: { url: "https://driftingwood.in/", label: "Visit live website" },
    },
    {
        slug: "design-dwellers",
        status: "published",
        client: "Design Dwellers Studio",
        industry: "Interior design studio",
        services: ["web"],
        summary:
            "A website for an interior design studio. It shows their projects and services, and visitors can ask for a consultation.",
        scope: ["Web Design", "Development", "Portfolio Pages", "Consultation Requests"],
        proof: {
            type: "website",
            projectType: "Interior Design Website",
            status: "Live Preview",
            urlLabel: "design-dwellers.vercel.app",
            video: "/portfolio/design-dwellers-website.webm?v=20260610-preview",
            poster: {
                src: "/portfolio/design-dwellers-website-poster.jpg",
                width: 1280,
                height: 800,
                alt: "Design Dwellers studio home page with a dark interior photograph",
            },
        },
        live: { url: "https://design-dwellers.vercel.app/", label: "Visit live preview" },
    },
];

const ALL_CASE_STUDIES: PortfolioCaseStudy[] = [...PUBLISHED_CASE_STUDIES, ...MARKETING_SAMPLE_CASE_STUDIES];

function orderForPreview(studies: PortfolioCaseStudy[]) {
    const rank = new Map(MARKETING_SAMPLE_PREVIEW_ORDER.map((slug, index) => [slug, index]));
    return [...studies].sort(
        (a, b) =>
            (rank.get(a.slug) ?? Number.MAX_SAFE_INTEGER) - (rank.get(b.slug) ?? Number.MAX_SAFE_INTEGER) ||
            studies.indexOf(a) - studies.indexOf(b),
    );
}

/**
 * The case studies built into the code. The site reads case studies from the
 * database (Super Admin → Case Studies) and falls back to these until they are
 * imported there; see lib/marketing-portfolio-store.ts.
 */
export function getBuiltInCaseStudies() {
    return orderForPreview(ALL_CASE_STUDIES);
}

/** The chip an unpublished case study carries on the preview: "Sample", "Draft", or false when published. */
export function getStudyMark(study: Pick<PortfolioCaseStudy, "status">): "Sample" | "Draft" | false {
    if (study.status === "published") return false;
    return study.status === "draft" ? "Draft" : "Sample";
}

/** What a page may show: everything on the noindex preview, published case studies elsewhere. */
export function selectCaseStudies(list: PortfolioCaseStudy[], { includeSamples = false } = {}) {
    return includeSamples ? list : list.filter((study) => study.status === "published");
}

/** Published case studies for a service page. */
export function filterServiceCaseStudies(list: PortfolioCaseStudy[], serviceIds: PortfolioServiceId[]) {
    return selectCaseStudies(list).filter((study) => study.services.some((id) => serviceIds.includes(id)));
}

/** The next case study in `list` that has its own page, wrapping round. */
export function findNextCaseStudy(study: PortfolioCaseStudy, list: PortfolioCaseStudy[]) {
    const withPages = list.filter(hasCaseStudyPage);
    if (withPages.length < 2) {
        return null;
    }

    const index = withPages.findIndex((item) => item.slug === study.slug);
    return withPages[(index + 1) % withPages.length];
}

export function getPortfolioCaseStudies({ includeSamples = false } = {}) {
    return selectCaseStudies(getBuiltInCaseStudies(), { includeSamples });
}

export function getPortfolioCaseStudy(slug: string | null | undefined, { includeSamples = false } = {}) {
    return getPortfolioCaseStudies({ includeSamples }).find((study) => study.slug === slug);
}

export function getPortfolioService(id: PortfolioServiceId) {
    return PORTFOLIO_SERVICES.find((service) => service.id === id) as PortfolioService;
}

export function hasCaseStudyPage(study: PortfolioCaseStudy) {
    return Boolean(study.story);
}

/**
 * Width of a title's longest word in ems of a wide display face, so headings
 * can size themselves to their column and never break a word apart.
 */
export function getTitleFitFactor(text: string) {
    const longest = Math.max(7, ...text.split(/\s+/).map((word) => word.length));
    return Number((longest * 0.78).toFixed(2));
}

export function getCaseStudyHref(study: PortfolioCaseStudy, { preview = false } = {}) {
    return preview ? `/portfolio/preview/${study.slug}` : `/portfolio/${study.slug}`;
}

/** Services with at least one case study, in menu order, with counts. */
export function getPortfolioServiceCounts(studies: PortfolioCaseStudy[]) {
    return PORTFOLIO_SERVICES.map((service) => ({
        service,
        count: studies.filter((study) => study.services.includes(service.id)).length,
    })).filter((entry) => entry.count > 0);
}

/**
 * What each service's example shows. Until a service has a published case
 * study, its sample appears on the portfolio and its service page as an
 * example: marked "Example", with no client name or headline result, and a
 * note that the numbers are illustrative. Publishing a real case study for
 * the service replaces it.
 */
export const SERVICE_EXAMPLES: Partial<Record<PortfolioServiceId, { title: string; text: string; includes: string[] }>> = {
    seo: {
        title: "Monthly SEO report",
        text: "Organic clicks from Google Search Console each month, the keywords that moved and how the site shows up on Google.",
        includes: ["Organic clicks and impressions by month", "The site's result on Google", "Keyword positions, before and after", "Page speed scores"],
    },
    social: {
        title: "Social media report",
        text: "The profile and posts we run, follower growth each month, and the messages that turn into bookings.",
        includes: ["The profile and posts we create", "Follower growth by month", "The best post or reel", "Messages and enquiries"],
    },
    ads: {
        title: "Ad campaign report",
        text: "The ads we run, the page they lead to, and leads and cost per lead week by week.",
        includes: ["The ad on the Google search page", "The landing page it leads to", "Leads and cost per lead each week", "Every step from search to enquiry"],
    },
    video: {
        title: "Video production",
        text: "The film, the cuts made for each channel, and how long people keep watching.",
        includes: ["The film and stills from the shoot", "Cuts for each channel", "How long people watched", "Views by channel"],
    },
    influencer: {
        title: "Influencer campaign report",
        text: "The creators we brief, the content they post, and the sign-ups each creator's code brings in.",
        includes: ["The creators and their content", "Sign-ups by creator code", "Every step from reach to sign-up", "Cost per sign-up"],
    },
};

export const EXAMPLE_MARK = "Example";

export type ServiceExample = {
    service: PortfolioService;
    study: PortfolioCaseStudy;
    copy: { title: string; text: string; includes: string[] };
};

/**
 * Examples for services that have a service page but no published case study
 * yet, in menu order, drawn from each service's sample in `list`. With
 * `serviceIds`, only those services.
 */
export function getServiceExamples(list: PortfolioCaseStudy[], serviceIds?: PortfolioServiceId[]): ServiceExample[] {
    const published = selectCaseStudies(list);
    const examples: ServiceExample[] = [];
    for (const service of PORTFOLIO_SERVICES) {
        const copy = SERVICE_EXAMPLES[service.id];
        if (!copy || !service.href) continue;
        if (serviceIds && !serviceIds.includes(service.id)) continue;
        if (published.some((study) => study.services.includes(service.id))) continue;
        const study = list.find((item) => item.status === "sample" && item.services[0] === service.id);
        if (study) examples.push({ service, study, copy });
    }
    return examples;
}

/** Published built-in case studies for a service page (pages use the store). */
export function getServiceCaseStudies(serviceIds: PortfolioServiceId[]) {
    return filterServiceCaseStudies(getBuiltInCaseStudies(), serviceIds);
}

/** The next built-in case study that has its own page, wrapping round. */
export function getNextCaseStudy(study: PortfolioCaseStudy, { includeSamples = false } = {}) {
    return findNextCaseStudy(study, getPortfolioCaseStudies({ includeSamples }));
}

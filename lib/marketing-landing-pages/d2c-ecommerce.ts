import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/d2c-ecommerce. D2C is one of the owner's client
// industries (lib/marketing-stats.ts). No client or result is named here:
// the numbers on the page are the owner's company-wide ones. Kept short, as
// the owner asked for fewer words.
const page: LandingPageData = {
    slug: "d2c-ecommerce",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/d2c-ecommerce`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "performance-marketing",
    navLabel: "D2C & ecommerce",
    metaTitle: "D2C & Ecommerce Marketing in Jaipur & Bengaluru",
    metaDescription:
        "Amazon, Meta and Google ads, Shopify stores and creator content for D2C and ecommerce brands, from Jaipur and Bengaluru. Weekly ROAS and ACoS reports.",
    keywords: [
        "D2C marketing agency in Jaipur",
        "D2C marketing agency in Bengaluru",
        "ecommerce marketing agency India",
        "Shopify marketing agency",
        "Amazon and Meta ads for D2C brands",
    ],
    title: "D2C & Ecommerce Marketing in Jaipur & Bengaluru",
    titleParts: ["D2C & Ecommerce Marketing", "in Jaipur & Bengaluru"],
    cardTitle: ["D2C", "& Ecommerce"],
    titleSize: "md",
    eyebrow: "For brands that sell online",
    summary:
        "Amazon, Meta and Google ads, a store that converts, and content that sells, run as one plan and measured on orders, ROAS and ACoS every week.",
    cardText: "Amazon, Meta and Google ads, Shopify stores and creator content for brands that sell online.",
    highlights: [
        "Amazon, Meta and Google ads",
        "Stores built to convert",
        "Creator content and reels",
        "Weekly ROAS and ACoS reports",
    ],
    image: {
        src: "/amazon-ads.svg",
        alt: "Online store listing and sales illustration",
    },
    ctaLabel: "Get a free growth plan",
    resultsLabel: "See our work",
    audience: [
        {
            title: "New D2C brands",
            text: "Launching a store or an Amazon listing and need the first steady orders.",
        },
        {
            title: "Brands selling on Amazon",
            text: "Selling on Amazon and your own store, and want both to grow together.",
        },
        {
            title: "Brands with rising ad costs",
            text: "Spending more each month for the same orders and need the waste found.",
        },
    ],
    deliverables: [
        {
            title: "Amazon ads",
            heading: ["Amazon", "Ads"],
            image: "/ppc4.svg",
            text: "Sponsored Products, Brands and Display, run to a target ACoS.",
            items: [
                "Campaigns by product and match type",
                "Search terms cleaned every week",
                "Listing fixes before budgets grow",
                "Weekly ACoS, TACoS and sales report",
            ],
        },
        {
            title: "Meta and Google ads",
            heading: ["Meta &", "Google Ads"],
            image: "/ppc3.svg",
            text: "Reels, carousels, search and Shopping ads that send buyers to your store.",
            items: [
                "Prospecting and retargeting campaigns",
                "Pixel, Conversions API and GA4 tracking",
                "Creative tested every week",
                "ROAS reported by campaign",
            ],
        },
        {
            title: "Store and listings",
            heading: ["Store", "& Listings"],
            image: "/web1.svg",
            text: "Product pages that turn clicks into orders.",
            items: [
                "Shopify or WooCommerce stores",
                "Fast, mobile-first product pages",
                "Checkout and cart fixes",
                "Amazon titles, bullets and A+ content",
            ],
        },
        {
            title: "Content and creators",
            heading: ["Content", "& Creators"],
            image: "/inf1.svg",
            text: "Product shoots, reels and creator videos for ads and social.",
            items: [
                "Product shoots and unboxing reels",
                "Creator videos you can run as ads",
                "A monthly content calendar",
                "Discount codes to count creator sales",
            ],
        },
    ],
    process: [
        { title: "Audit", description: "Ads, store, listings and tracking checked." },
        { title: "Plan", description: "One budget across Amazon, Meta and Google." },
        { title: "Launch", description: "Campaigns, creative and fixes go live." },
        { title: "Scale", description: "Weekly changes to what sells best." },
    ],
    expectations: [
        "Ad accounts stay in your name",
        "Weekly ROAS, ACoS and orders report",
        "Tracking checked before spend grows",
        "Reply within 24 hours",
    ],
    pricing: {
        from: "₹49,999 a month",
    },
    caseStudies: {
        services: ["web"],
        title: "Online Stores And Websites",
        linkLabel: "See all web projects",
    },
    faqs: [
        {
            question: "Which should a D2C brand start with: Amazon, Meta or Google?",
            answer: "It depends on where your buyers already shop. If your product sells on Amazon, Sponsored Products usually bring the quickest orders. Meta builds demand for new products, and Google catches people already searching. We suggest the split after a free audit.",
        },
        {
            question: "Do you build Shopify stores?",
            answer: "Yes. We build and fix Shopify and WooCommerce stores, with fast product pages and tracking set up at launch.",
        },
        {
            question: "How do you measure results?",
            answer: "On orders and money: ROAS and ACoS by campaign, TACoS on Amazon, and orders by channel, in a weekly report.",
        },
        {
            question: "How much does it cost?",
            answer: "Monthly plans start from ₹49,999 a month. Your ad spend goes to the ad platforms directly, separate from our fee, and you see the full plan and price before anything starts.",
        },
    ],
    relatedLinks: [
        {
            title: "Amazon Ads",
            href: "/services/amazon-ads",
            description: "Our strongest service, with a #1 Best Seller result.",
        },
        {
            title: "Performance Marketing",
            href: "/services/performance-marketing",
            description: "One plan and budget across Amazon, Meta and Google ads.",
        },
        {
            title: "Amazon ACoS Calculator",
            href: "/services/amazon-ads/acos-calculator",
            description: "Free: your break-even and target ACoS in seconds.",
        },
    ],
    relatedArticles: [
        {
            title: "Building Data-Driven PPC Campaigns",
            href: "/blog/building-data-driven-ppc-campaigns-the-modern-roi-framework",
            category: "Campaign ROI",
            description: "Build campaigns around clean data and the numbers that matter.",
        },
        {
            title: "Conversion Funnel Mapping And Optimization",
            href: "/blog/conversion-funnel-mapping-and-optimization-to-stop-leaks",
            category: "Conversion Paths",
            description: "Find where shoppers drop off between product page and order.",
        },
    ],
    closing: {
        title: "Ready for more",
        accent: "orders online?",
        text: "Send us your store or Amazon link. We will audit your ads and store for free.",
    },
    seo: {
        name: "D2C and Ecommerce Marketing in Jaipur and Bengaluru",
        description:
            "Amazon, Meta and Google ads, Shopify stores, listings and creator content for D2C and ecommerce brands in Jaipur and Bengaluru, with weekly ROAS and ACoS reports.",
        serviceType: "Ecommerce marketing",
        breadcrumbName: "D2C & ecommerce",
    },
};

export default page;

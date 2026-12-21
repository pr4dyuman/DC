import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/fashion. Fashion is one of the owner's client
// industries (lib/marketing-stats.ts). No client or result is named here.
// Kept short, as the owner asked for fewer words.
const page: LandingPageData = {
    slug: "fashion",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/fashion`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "social-media-marketing",
    navLabel: "Fashion brands",
    metaTitle: "Fashion Brand Marketing in Jaipur & Bengaluru",
    metaDescription:
        "Instagram, reels, creators and Meta and Amazon ads for fashion and ethnic wear brands, from Jaipur and Bengaluru. Measured on orders and ROAS.",
    keywords: [
        "fashion marketing agency in Jaipur",
        "fashion marketing agency in Bengaluru",
        "clothing brand marketing agency India",
        "ethnic wear brand marketing",
        "fashion influencer marketing India",
    ],
    title: "Fashion Brand Marketing in Jaipur & Bengaluru",
    titleParts: ["Fashion Brand Marketing", "in Jaipur & Bengaluru"],
    cardTitle: ["Fashion", "Brands"],
    titleSize: "md",
    eyebrow: "For clothing and ethnic wear brands",
    summary:
        "Instagram, reels, creators and Meta and Amazon ads for fashion brands, planned around drops and festive seasons and measured on orders.",
    cardText: "Instagram, reels, creators and ads for clothing and ethnic wear brands.",
    highlights: [
        "Instagram and reels",
        "Creators and styling videos",
        "Meta and Amazon ads",
        "Festive and sale calendars",
    ],
    image: {
        src: "/smm1.svg",
        alt: "Fashion brand Instagram illustration",
    },
    ctaLabel: "Get a free fashion plan",
    resultsLabel: "See our work",
    audience: [
        {
            title: "Ethnic and festive wear",
            text: "Kurtas, sarees and lehengas that sell around weddings and festivals.",
        },
        {
            title: "Online clothing labels",
            text: "Labels selling through Instagram, their own store and marketplaces.",
        },
        {
            title: "Boutiques and stores",
            text: "Shops that want more walk-ins and WhatsApp orders.",
        },
    ],
    deliverables: [
        {
            title: "Instagram and reels",
            heading: ["Instagram", "& Reels"],
            image: "/smm4.svg",
            text: "A content plan built around new drops and seasons.",
            items: [
                "A monthly content calendar",
                "Styling and try-on reels",
                "Product and lookbook shoots",
                "Captions and hashtags that bring orders",
            ],
        },
        {
            title: "Creators",
            heading: ["Creator", "Campaigns"],
            image: "/inf1.svg",
            text: "Creators who style your pieces for their followers.",
            items: [
                "Creators matched to your buyers",
                "Usage rights to run their reels as ads",
                "Discount codes to count sales",
                "Festive and wedding-season campaigns",
            ],
        },
        {
            title: "Meta and Amazon ads",
            heading: ["Meta &", "Amazon Ads"],
            image: "/ppc3.svg",
            text: "Catalogue, reels and search ads that turn browsing into orders.",
            items: [
                "Catalogue and retargeting ads",
                "Sale and festive campaigns",
                "Amazon Sponsored Products for best sellers",
                "Weekly ROAS and ACoS report",
            ],
        },
        {
            title: "Store and WhatsApp orders",
            heading: ["Store &", "WhatsApp"],
            image: "/web1.svg",
            text: "A store and a WhatsApp path that make ordering easy.",
            items: [
                "Shopify store with size guides",
                "WhatsApp order buttons",
                "Fast, mobile-first product pages",
                "Tracking set up at launch",
            ],
        },
    ],
    process: [
        { title: "Audit", description: "Instagram, ads, store and reviews checked." },
        { title: "Plan", description: "Drops, festive dates and budget mapped." },
        { title: "Launch", description: "Content, creators and ads go live." },
        { title: "Scale", description: "Weekly changes to what sells best." },
    ],
    expectations: [
        "Accounts stay in your name",
        "A content calendar a month ahead",
        "Weekly orders and ROAS report",
        "Reply within 24 hours",
    ],
    pricing: {
        from: "₹49,999 a month",
    },
    caseStudies: {
        services: ["social", "influencer"],
        title: "Social And Creator Work",
        linkLabel: "See all social work",
    },
    faqs: [
        {
            question: "When should a fashion brand start festive campaigns?",
            answer: "Plan content and creators six to eight weeks before the festival or wedding season, and start ads two to three weeks before, so the posts have reach when buyers start shopping.",
        },
        {
            question: "Do you work with fashion creators?",
            answer: "Yes. We shortlist creators whose followers match your buyers, agree usage rights so their reels can run as ads, and track sales with discount codes.",
        },
        {
            question: "Can you take orders through WhatsApp?",
            answer: "Yes. Many fashion buyers prefer to ask about size and fabric first, so we add WhatsApp order buttons to your store and Instagram.",
        },
        {
            question: "How much does it cost?",
            answer: "Monthly plans start from ₹49,999 a month. Ad spend and creator fees are separate from our fee, and you see the full plan and price before anything starts.",
        },
    ],
    relatedLinks: [
        {
            title: "Social Media Marketing",
            href: "/services/social-media-marketing",
            description: "Instagram content, reels and paid social.",
        },
        {
            title: "Influencer Marketing",
            href: "/services/influencer-marketing",
            description: "Creators matched to your buyers, with sales tracked.",
        },
        {
            title: "Meta Ads",
            href: "/services/meta-ads",
            description: "Facebook and Instagram ads measured on sales.",
        },
    ],
    relatedArticles: [
        {
            title: "How To Track Instagram Creator Sales",
            href: "/blog/track-instagram-creator-affiliate-sales",
            category: "Influencer Marketing",
            description: "Set up discount codes and UTMs so creator sales can be counted.",
        },
        {
            title: "Influencer Contracts And Usage Rights",
            href: "/blog/influencer-collaboration-contracts-usage-rights",
            category: "Influencer Marketing",
            description: "Agree who can use creator content, where and for how long.",
        },
    ],
    closing: {
        title: "Ready for your",
        accent: "next drop?",
        text: "Send us your Instagram or store link. We will suggest a plan for your next season, free.",
    },
    seo: {
        name: "Fashion Brand Marketing in Jaipur and Bengaluru",
        description:
            "Instagram, reels, creators and Meta and Amazon ads for fashion and ethnic wear brands in Jaipur and Bengaluru, measured on orders and ROAS.",
        serviceType: "Fashion brand marketing",
        breadcrumbName: "Fashion",
    },
};

export default page;

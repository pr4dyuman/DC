import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/skincare-beauty. Skincare is one of the owner's
// client industries (lib/marketing-stats.ts). No client or result is named
// here, and ad claims stay within Meta's and Amazon's rules for cosmetics.
// Kept short, as the owner asked for fewer words.
const page: LandingPageData = {
    slug: "skincare-beauty",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/skincare-beauty`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "meta-ads",
    navLabel: "Skincare & beauty",
    metaTitle: "Skincare & Beauty Marketing in Jaipur & Bengaluru",
    metaDescription:
        "Meta and Amazon ads, creator reels and product content for skincare and beauty brands, from Jaipur and Bengaluru. Claims kept within ad rules.",
    keywords: [
        "skincare marketing agency India",
        "beauty brand marketing agency Jaipur",
        "skincare brand marketing Bengaluru",
        "cosmetics ads agency",
        "beauty influencer marketing India",
    ],
    title: "Skincare & Beauty Marketing in Jaipur & Bengaluru",
    titleParts: ["Skincare & Beauty Marketing", "in Jaipur & Bengaluru"],
    cardTitle: ["Skincare", "& Beauty"],
    titleSize: "md",
    eyebrow: "For skincare and beauty brands",
    summary:
        "Meta and Amazon ads, creator reels and product content for skincare and beauty brands, with claims kept within the platforms' rules.",
    cardText: "Meta and Amazon ads, creator reels and product content for skincare and beauty brands.",
    highlights: [
        "Meta and Amazon ads",
        "Creator reels and reviews",
        "Claims checked against ad rules",
        "Weekly ROAS and ACoS reports",
    ],
    image: {
        src: "/smm5.svg",
        alt: "Beauty brand social media illustration",
    },
    ctaLabel: "Get a free beauty plan",
    resultsLabel: "See our work",
    audience: [
        {
            title: "New skincare brands",
            text: "Launching serums, creams or kits and need the first repeat buyers.",
        },
        {
            title: "Beauty brands on Amazon",
            text: "Selling on Amazon and other marketplaces as well as your own store.",
        },
        {
            title: "Salons and clinics with products",
            text: "Selling your own range alongside services.",
        },
    ],
    deliverables: [
        {
            title: "Meta ads",
            heading: ["Meta", "Ads"],
            image: "/ppc3.svg",
            text: "Reels and carousel ads that show texture, routine and results honestly.",
            items: [
                "Prospecting and retargeting campaigns",
                "Creative built within Meta's beauty rules",
                "Pixel and Conversions API tracking",
                "Weekly ROAS by campaign",
            ],
        },
        {
            title: "Amazon ads",
            heading: ["Amazon", "Ads"],
            image: "/ppc4.svg",
            text: "Sponsored Products and Brands for your hero products.",
            items: [
                "Campaigns by product and skin concern",
                "Search terms cleaned every week",
                "Listings with clear ingredients and use",
                "Weekly ACoS and sales report",
            ],
        },
        {
            title: "Creators and reviews",
            heading: ["Creators", "& Reviews"],
            image: "/inf1.svg",
            text: "Creators who use the product on camera, with their rights agreed.",
            items: [
                "Creators matched to skin type and audience",
                "Usage rights to run their videos as ads",
                "Discount codes to count sales",
                "Seeding kits for new launches",
            ],
        },
        {
            title: "Product content",
            heading: ["Product", "Content"],
            image: "/vpd1.svg",
            text: "Shoots and reels for your store, listings and ads.",
            items: [
                "Product and texture shoots",
                "Routine and how-to reels",
                "A+ content for Amazon",
                "A monthly content calendar",
            ],
        },
    ],
    process: [
        { title: "Audit", description: "Ads, listings, content and reviews checked." },
        { title: "Plan", description: "Hero products, channels and budget agreed." },
        { title: "Launch", description: "Ads, creators and content go live." },
        { title: "Scale", description: "Weekly changes to what sells best." },
    ],
    expectations: [
        "Ad accounts stay in your name",
        "Claims checked against ad rules",
        "Weekly ROAS, ACoS and orders report",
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
            question: "Can skincare ads show before-and-after photos?",
            answer: "Meta does not allow before-and-after images or images that promise unlikely results in these ads, so we build them around texture, routine and real use, and check every claim before it runs.",
        },
        {
            question: "Should a beauty brand sell on Amazon?",
            answer: "Often yes, alongside your own store: many shoppers search Amazon for skincare first. We run Sponsored Products for your hero products and keep listings clear on ingredients and use.",
        },
        {
            question: "Do you work with creators?",
            answer: "Yes. We shortlist creators whose audience matches your buyers, agree usage rights so their videos can run as ads, and track sales with discount codes.",
        },
        {
            question: "How much does it cost?",
            answer: "Monthly plans start from ₹49,999 a month. Ad spend and creator fees are separate from our fee, and you see the full plan and price before anything starts.",
        },
    ],
    relatedLinks: [
        {
            title: "Meta Ads",
            href: "/services/meta-ads",
            description: "Facebook and Instagram ads measured on sales.",
        },
        {
            title: "Influencer Marketing",
            href: "/services/influencer-marketing",
            description: "Creators matched to your buyers, with sales tracked.",
        },
        {
            title: "Amazon Ads",
            href: "/services/amazon-ads",
            description: "Sponsored Products, Brands and Display, run to a target ACoS.",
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
        title: "Ready to grow",
        accent: "your beauty brand?",
        text: "Send us your store or Amazon link. We will suggest the right mix of ads, creators and content, free.",
    },
    seo: {
        name: "Skincare and Beauty Marketing in Jaipur and Bengaluru",
        description:
            "Meta and Amazon ads, creator reels and product content for skincare and beauty brands in Jaipur and Bengaluru, with claims kept within the platforms' rules.",
        serviceType: "Beauty brand marketing",
        breadcrumbName: "Skincare & beauty",
    },
};

export default page;

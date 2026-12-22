import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/d2c-ecommerce. D2C is one of the owner's client
// industries (lib/marketing-stats.ts). Primary keyword: "D2C marketing agency
// in Jaipur". No client result is claimed. The numbers under the header are
// the owner's company-wide ones. The ad month and the refused parcels are
// made-up examples that use the same figures. The RTO rates are ClickPost's
// (a logistics software company) and the page says so.
const page: LandingPageData = {
    slug: "d2c-ecommerce",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/d2c-ecommerce`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "performance-marketing",
    navLabel: "D2C & ecommerce",
    metaTitle: "D2C Marketing Agency in Jaipur & Bangalore",
    metaDescription:
        "D2C marketing agency in Jaipur and Bengaluru: Amazon, Meta and Google ads, Shopify stores, and COD returns checked against ad sales. From ₹49,999 a month.",
    keywords: [
        "D2C marketing agency in Jaipur",
        "D2C marketing agency in Bangalore",
        "D2C marketing agency in Bengaluru",
        "ecommerce marketing agency in Jaipur",
        "Shopify marketing agency in Jaipur",
        "D2C performance marketing agency India",
        "Amazon and Meta ads for D2C brands",
        "ROAS after RTO on COD orders",
    ],
    title: "D2C Marketing Agency in Jaipur & Bengaluru",
    titleParts: ["D2C Marketing Agency", "in Jaipur & Bengaluru"],
    cardTitle: ["D2C", "& Ecommerce"],
    titleSize: "md",
    eyebrow: "For brands that sell online",
    summary:
        "Amazon, Meta and Google ads and Shopify stores for D2C brands in Jaipur and Bengaluru, with COD returns checked against ad sales.",
    cardText: "Amazon, Meta and Google ads and Shopify stores for brands that sell online, with COD returns checked.",
    highlights: [
        "Amazon, Meta and Google ads",
        "Shopify and WooCommerce stores",
        "COD returns checked",
        "Weekly orders and ROAS report",
    ],
    image: {
        src: "/amazon-ads.svg",
        alt: "Online store listing and sales illustration",
    },
    ctaLabel: "Get a free store check",
    resultsLabel: "See our work",
    audience: [
        {
            title: "New D2C brands",
            text: "Just launched? We work on your first regular orders.",
        },
        {
            title: "Brands on Amazon",
            text: "You sell on Amazon and your own store and want both to grow.",
        },
        {
            title: "Rising ad bills",
            text: "Ad bill going up, orders the same? We find the campaigns wasting money.",
        },
    ],
    deliverables: [
        {
            title: "Amazon ads",
            heading: ["Amazon", "Ads"],
            image: "/ppc4.svg",
            text: "Sponsored Products, Sponsored Brands and display ads, run to a target ACoS.",
            items: [
                "Campaigns by product",
                "Search terms read every week",
                "Listing fixes before bigger budgets",
                "Weekly ACoS and sales numbers",
            ],
        },
        {
            title: "Meta and Google ads",
            heading: ["Meta &", "Google Ads"],
            image: "/ppc3.svg",
            text: "Reels, carousels, search and Shopping ads for your store.",
            items: [
                "Ads for new and returning buyers",
                "Pixel, Conversions API and GA4 set up",
                "New creatives tested",
                "ROAS for each campaign",
            ],
        },
        {
            title: "Store and listings",
            heading: ["Store", "& Listings"],
            image: "/web1.svg",
            text: "Shopify or WooCommerce stores, and your Amazon listings.",
            items: [
                "Shopify and WooCommerce builds",
                "Product pages made for phones",
                "Cart and checkout fixes",
                "Amazon titles, bullets and A+ content",
            ],
        },
        {
            title: "Content and creators",
            heading: ["Content", "& Creators"],
            image: "/inf1.svg",
            text: "Product reels and creator videos for ads and social.",
            items: [
                "Unboxing and product reels",
                "Creator videos you can run as ads",
                "A monthly content calendar",
                "Discount codes to count creator sales",
            ],
        },
    ],
    process: [
        { title: "Audit", description: "Ads, store, listings and tracking checked." },
        { title: "Plan", description: "One budget across Amazon, Meta and Google." },
        { title: "Launch", description: "Ads and store fixes go live." },
        { title: "Scale", description: "Every week, more money to what sells." },
    ],
    expectations: [
        "Ad accounts stay in your name",
        "No lock-in contract",
        "Tracking checked before budgets grow",
        "Weekly report: spend, orders, cost per order",
    ],
    pricing: {
        from: "₹49,999 a month",
    },
    caseStudies: {
        services: ["web"],
        title: "A Store We Built",
        linkLabel: "See all web projects",
    },
    faqs: [
        {
            question: "How much does a D2C marketing agency in Jaipur or Bengaluru charge?",
            answer: "Plans start at ₹49,999 a month. Ad spend goes to Amazon, Meta or Google, separate from our fee. Websites and video are quoted per project.",
        },
        {
            question: "Does your ROAS count COD orders that come back?",
            answer: "Ads Manager can count them. So we put its figure next to the delivered sales from your order export, and you see both.",
        },
        {
            question: "How do I reduce COD returns without switching COD off?",
            answer: "Confirm orders on WhatsApp before you ship, and give buyers a small reason to pay online. Then spend less on ads where parcels keep coming back.",
        },
        {
            question: "Should a new D2C brand in India start with Amazon, Meta or Google ads?",
            answer: "If people already search for what you sell, start with Amazon or Google. If they don't know it exists yet, start with Meta.",
        },
        {
            question: "Do you build Shopify stores?",
            answer: "Yes, Shopify and WooCommerce, with payment, shipping and WhatsApp set up.",
        },
    ],
    relatedLinks: [
        {
            title: "Amazon Ads",
            href: "/services/amazon-ads",
            description: "Run to a target ACoS.",
        },
        {
            title: "Performance Marketing",
            href: "/services/performance-marketing",
            description: "One budget across platforms.",
        },
        {
            title: "Amazon ACoS Calculator",
            href: "/services/amazon-ads/acos-calculator",
            description: "Find your break-even ACoS.",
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
        title: "Check your ads against",
        accent: "delivered orders.",
        text: "Send your store link. We reply within 24\u00a0hours and check your ads and store, free.",
    },
    seo: {
        name: "D2C Marketing Agency in Jaipur and Bengaluru",
        description:
            "D2C marketing agency in Jaipur and Bengaluru running Amazon, Meta and Google ads, Shopify stores and creator content, with COD returns checked against ad sales.",
        serviceType: "Ecommerce marketing",
        breadcrumbName: "D2C & ecommerce",
    },
    story: {
        kicker: "For D2C and ecommerce brands",
        lede: "We run your Amazon, Meta and Google ads, and we count the COD parcels that come back.",
        // Every order is ₹1,000: 400 ordered (4x), 16 cancelled, 64 sent back
        // undelivered, 30 returned. 1,10,000 lost, so 2,90,000 (2.9x) is left.
        visual: {
            type: "roas",
            title: "Ad sales in a month, after returns",
            spend: 100000,
            attributed: 400000,
            losses: [
                { label: "Cancelled before dispatch", amount: 16000 },
                { label: "COD parcels that came back (RTO)", amount: 64000 },
                { label: "Returned after delivery", amount: 30000 },
            ],
        },
        numbers: [
            { value: "#1", label: "Best Seller on Amazon for a client" },
            { value: "₹100L+", label: "in ad spend managed" },
            { value: "10+", label: "e-commerce partners" },
        ],
        blocks: [
            {
                type: "worked",
                title: "What those 64 parcels cost",
                intro: "In the example above, ₹64,000 of COD orders came back. At ₹1,000 an order, that's 64 parcels.",
                rows: [
                    { label: "Ad money (₹250 an order at 4x ROAS)", value: "₹16,000" },
                    { label: "Shipping both ways (₹150 a parcel)", value: "₹9,600" },
                    { label: "Packing (₹20 a parcel)", value: "₹1,280" },
                    { label: "Spent, nothing sold", value: "₹26,880", strong: true },
                ],
                note: "Example figures. Yours will differ.",
            },
            {
                type: "problems",
                title: "What we check every week",
                items: [
                    {
                        problem: "Refused parcels still count as sales",
                        fix: "If your pixel fires at checkout, Meta counts the order even when the parcel comes back. We compare its sales figure with your delivered orders.",
                    },
                    {
                        problem: "Some campaigns bring more refused parcels",
                        fix: "With tagged ad links and your order export, we find the campaigns and pin codes where parcels keep coming back, and move money away from them.",
                    },
                    {
                        problem: "Amazon spend keeps creeping up",
                        fix: "Every week we block the searches that spend and don't sell.",
                    },
                ],
            },
            {
                type: "figures",
                tone: "yellow",
                title: "Cash on delivery comes back far more often",
                items: [
                    {
                        value: "37.5%",
                        label: "of cash-on-delivery parcels came back"
                    },
                    {
                        value: "5.3%",
                        label: "of prepaid parcels came back"
                    }
                ],
                note: "Source: ClickPost, which sells shipping software. Figures are from its own network in FY2026, brands with 1,000+ COD shipments. Not a national average."
            },
            {
                type: "work",
                title: "A store we built",
                intro: "Drifting Wood sells furniture at driftingwood.in.",
                projects: ["drifting-wood"],
            },
            {
                type: "price",
                title: "Our fee",
                text: "Ad spend goes to the ad platform, separate from our fee.",
            },
            { type: "faq", title: "Questions D2C brands ask" },
            { type: "links", title: "Related" },
        ],
    },
};

export default page;

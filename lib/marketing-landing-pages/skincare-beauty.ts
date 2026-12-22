import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/skincare-beauty. Skincare is one of the owner's
// client industries (lib/marketing-stats.ts). Primary keyword: "skincare
// marketing agency in Jaipur". No client or result is named. The ad lines in
// the header picture are made-up examples. The rules come from the ASCI Code,
// ASCI's influencer guidelines and Meta's ad policies as read in December 2026.
// The COD return band is ClickPost's (a logistics software company), and the
// review advice is Amazon Ads'. Meta's before-and-after rule changed during
// 2026, so re-read it when editing the first question.
const page: LandingPageData = {
    slug: "skincare-beauty",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/skincare-beauty`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "meta-ads",
    navLabel: "Skincare & beauty",
    metaTitle: "Skincare Marketing Agency in Jaipur & Bangalore",
    metaDescription:
        "Skincare marketing agency in Jaipur and Bengaluru: Meta and Amazon ads, creator reels, and claims checked against ASCI and Meta rules. From ₹49,999 a month.",
    keywords: [
        "skincare marketing agency in Jaipur",
        "skincare marketing agency in Bangalore",
        "beauty brand marketing agency in Bengaluru",
        "skincare brand marketing agency India",
        "cosmetic brand marketing agency India",
        "Meta ads for skincare brands",
        "Amazon ads for skincare and beauty brands",
        "skincare influencer marketing India",
    ],
    title: "Skincare Marketing Agency in Jaipur & Bengaluru",
    titleParts: ["Skincare Marketing Agency", "in Jaipur & Bengaluru"],
    cardTitle: ["Skincare", "& Beauty"],
    titleSize: "md",
    eyebrow: "For skincare and beauty brands",
    summary:
        "Meta and Amazon ads and creator reels for skincare and beauty brands in Jaipur and Bengaluru, with claims checked against ASCI and Meta rules.",
    cardText: "Meta and Amazon ads and creator reels for skincare and beauty brands, with claims checked before they run.",
    highlights: [
        "Meta and Amazon ads",
        "Creator reels",
        "Claims checked before they run",
        "Weekly orders and ROAS report",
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
            text: "New serum or cream? We work on first orders, then repeat orders.",
        },
        {
            title: "Beauty brands on Amazon",
            text: "You sell on Amazon and other marketplaces as well as your own store.",
        },
        {
            title: "Salons with their own range",
            text: "You sell your own products alongside your services.",
        },
    ],
    deliverables: [
        {
            title: "Meta ads",
            heading: ["Meta", "Ads"],
            image: "/ppc3.svg",
            text: "Reels and carousel ads showing the texture on skin and where it fits in a routine.",
            items: [
                "Ads for new and returning buyers",
                "Claims checked before they run",
                "Pixel and Conversions API set up",
                "Weekly ROAS by campaign",
            ],
        },
        {
            title: "Amazon ads",
            heading: ["Amazon", "Ads"],
            image: "/ppc4.svg",
            text: "Sponsored Products and Sponsored Brands for your best sellers.",
            items: [
                "Campaigns by product and skin concern",
                "Search terms read every week",
                "Listings with ingredients and how to use",
                "Weekly ACoS and sales",
            ],
        },
        {
            title: "Creators and kits",
            heading: ["Creators", "& Kits"],
            image: "/inf1.svg",
            text: "Creators use your product on camera, and we agree the right to run their videos as ads.",
            items: [
                "Creators matched to skin type and audience",
                "Right to run their videos as ads",
                "Discount codes to count sales",
                "A disclosure label on paid and gifted posts",
            ],
        },
        {
            title: "Product content",
            heading: ["Product", "Content"],
            image: "/vpd1.svg",
            text: "Photos and reels for your store, listings and ads.",
            items: [
                "Texture and routine reels",
                "Listing photos",
                "A+ content for Amazon",
                "A monthly content calendar",
            ],
        },
    ],
    process: [
        { title: "Audit", description: "Ads, listings and claims checked." },
        { title: "Plan", description: "Hero products, channels and budget agreed." },
        { title: "Launch", description: "Ads and creators go live." },
        { title: "Scale", description: "Money moves to what sells." },
    ],
    expectations: [
        "Ad accounts stay in your name",
        "No lock-in contract",
        "Claims checked before they run",
        "Weekly report: spend, orders, cost per order",
    ],
    pricing: {
        from: "₹49,999 a month",
    },
    caseStudies: {
        services: ["influencer"],
        title: "Creator Campaigns",
        linkLabel: "See all creator work",
    },
    faqs: [
        {
            question: "Can skincare ads show before-and-after photos?",
            answer: "On Meta, yes for now, as long as the ad doesn't run down anyone's looks. We check Meta's policy again before your ads run. Ads for procedures must target adults. Creams are exempt from that rule, but we still target 18 and over. ASCI also bans misleading exaggeration.",
        },
        {
            question: "Which words get a skincare ad rejected on Meta?",
            answer: "Words that point at the reader's age or health. Meta allows 'Our new lotion and creams fight wrinkles like never before!' but not 'Ready to upgrade your skin to look younger?' ASCI would still want proof for the first.",
        },
        {
            question: "Do creators have to label a post if we only sent them a free kit?",
            answer: "Yes, as soon as they mention your product, even if you never asked them to. ASCI counts a free or discounted product as a connection with your brand. 'Free gift' or Instagram's Paid Partnership tag works.",
        },
        {
            question: "Can a creator say our product treats acne?",
            answer: "No. India's drug regulator says cosmetics are not for treatment (CDSCO notice, 18 May 2026), so a skincare cosmetic can't claim to treat acne, whoever says it. A creator can show how they use it, and any claim about how skin looks still needs proof.",
        },
        {
            question: "How much does a skincare marketing agency in Jaipur or Bengaluru charge?",
            answer: "Plans start at ₹49,999 a month. Ad spend and creator fees are separate, and video is quoted per project.",
        },
    ],
    relatedLinks: [
        {
            title: "Meta Ads",
            href: "/services/meta-ads",
            description: "Facebook and Instagram.",
        },
        {
            title: "Influencer Marketing",
            href: "/services/influencer-marketing",
            description: "Creators, with sales tracked.",
        },
        {
            title: "Amazon Ads",
            href: "/services/amazon-ads",
            description: "Run to a target ACoS.",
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
        title: "Check your ad lines",
        accent: "before they run.",
        text: "Send your product link. We reply within 24\u00a0hours with free advice on whether to start with ads or creators.",
    },
    seo: {
        name: "Skincare Marketing Agency in Jaipur and Bengaluru",
        description:
            "Skincare marketing agency in Jaipur and Bengaluru running Meta and Amazon ads and creator reels for beauty brands, with claims checked against ASCI and Meta rules.",
        serviceType: "Beauty brand marketing",
        breadcrumbName: "Skincare & beauty",
    },
    story: {
        kicker: "For skincare and beauty brands",
        lede: "We check your claims before an ad goes live, then run your Meta and Amazon ads and creator reels.",
        visual: {
            type: "claims",
            title: "Ad lines we'd change",
            lines: [
                { before: "Ready to upgrade your skin to look younger?", after: "Retinol night cream. Start with two nights a week." },
                { before: "Remove dark spots in 7 days", after: "10% vitamin C serum. Every morning, then sunscreen." },
                { before: "Get fairer in two weeks", after: "Niacinamide face cream for morning and night." },
            ],
        },
        numbers: [
            { value: "#1", label: "Best Seller on Amazon for a client" },
            { value: "₹100L+", label: "in ad spend managed" },
            { value: "10+", label: "e-commerce partners" },
        ],
        blocks: [
            {
                type: "table",
                title: "Claim rules we check first",
                intro: "ASCI, Meta and CDSCO rules for ads in India, as of December 2026.",
                columns: ["In your ad", "The rule", "So we"],
                rows: [
                    ["Any claim", "ASCI: you must be able to prove it", "Ask for proof first"],
                    ["Photos and words", "ASCI: no misleading exaggeration", "Keep before-and-after honest"],
                    ["Lines about the reader", "Meta: don't imply their age or health", "Talk about the product"],
                    ["Treatment claims", "CDSCO: cosmetics are not for treating a condition", "Cut words like treats or cures"],
                    ["Skin colour", "ASCI: never show darker skin as a disadvantage", "Drop dark-to-fair storylines"],
                ],
            },
            { type: "faq", title: "Questions skincare brands ask" },
            {
                type: "problems",
                title: "Before you scale up",
                items: [
                    {
                        problem: "Few reviews so far",
                        fix: "Start your ads with the products that already have good reviews.",
                    },
                    {
                        problem: "Stock runs out in a sale week",
                        fix: "Sponsored Products stop showing when you're out of stock, so we check stock before raising budgets.",
                    },
                    {
                        problem: "COD parcels come back",
                        fix: "ClickPost, a logistics software company, puts the typical COD return-to-origin in beauty and personal care at 18% to 27%. Judge ads on delivered orders.",
                    },
                ],
            },
            {
                type: "price",
                title: "What it costs",
                text: "Ad spend goes to Meta or Amazon. Creator fees, kits and video shoots are extra.",
            },
            { type: "links", title: "Related" },
        ],
    },
};

export default page;

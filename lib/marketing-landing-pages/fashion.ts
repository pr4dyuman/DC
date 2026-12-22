import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/fashion. Fashion is one of the owner's client
// industries (lib/marketing-stats.ts). Primary keyword: "fashion marketing
// agency in Jaipur". No client or result is named. The 2027 festival and
// wedding dates are Drik Panchang's (Jaipur), and the COD return range is
// ClickPost's (a logistics software company).
const page: LandingPageData = {
    slug: "fashion",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/fashion`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "social-media-marketing",
    navLabel: "Fashion brands",
    metaTitle: "Fashion Marketing Agency in Jaipur & Bangalore",
    metaDescription:
        "Fashion marketing agency in Jaipur and Bengaluru: reels, creators, Meta and Amazon ads, timed to 2027 festival and wedding dates. From ₹49,999 a month.",
    keywords: [
        "fashion marketing agency in Jaipur",
        "clothing brand marketing agency in Jaipur",
        "fashion marketing agency in Bangalore",
        "clothing brand digital marketing agency India",
        "ethnic wear brand marketing",
        "kurti brand marketing",
        "Meta ads for clothing brands",
        "fashion influencer marketing in Jaipur",
    ],
    title: "Fashion Marketing Agency in Jaipur & Bengaluru",
    titleParts: ["Fashion Marketing Agency", "in Jaipur & Bengaluru"],
    cardTitle: ["Fashion", "Brands"],
    titleSize: "md",
    eyebrow: "For clothing and ethnic wear labels",
    summary:
        "Reels, creators and Meta and Amazon ads for clothing and ethnic wear brands in Jaipur and Bengaluru, timed to festival and wedding dates.",
    cardText: "Reels, creators and ads for kurta, saree and clothing brands, timed to festival and wedding dates.",
    highlights: [
        "Reels and lookbooks",
        "Creators wearing your pieces",
        "Meta and Amazon ads",
        "2027 dates planned ahead",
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
            text: "Selling kurtas, sarees or lehengas? We plan around your festival and wedding months.",
        },
        {
            title: "Online clothing labels",
            text: "You sell on Instagram, your own store and marketplaces.",
        },
        {
            title: "Boutiques and stores",
            text: "You want more walk-ins and WhatsApp orders.",
        },
    ],
    deliverables: [
        {
            title: "Instagram and reels",
            heading: ["Instagram", "& Reels"],
            image: "/smm4.svg",
            text: "Posts and reels planned around your collections and the season.",
            items: [
                "A monthly content calendar",
                "Styling and try-on reels",
                "Lookbook shoots",
                "Captions with price, size and how to order",
            ],
        },
        {
            title: "Creators",
            heading: ["Creator", "Campaigns"],
            image: "/inf1.svg",
            text: "Creators wear your pieces for their followers.",
            items: [
                "Creators matched to your buyers",
                "Right to run their reels as ads",
                "Discount codes to count sales",
                "A disclosure label on paid and gifted posts",
            ],
        },
        {
            title: "Meta and Amazon ads",
            heading: ["Meta &", "Amazon Ads"],
            image: "/ppc3.svg",
            text: "Catalogue ads that bring back people who looked at a piece.",
            items: [
                "Catalogue and retargeting ads",
                "Festive and wedding campaigns",
                "Sponsored Products for best sellers",
                "Weekly ROAS and ACoS",
            ],
        },
        {
            title: "Store and WhatsApp orders",
            heading: ["Store &", "WhatsApp"],
            image: "/web1.svg",
            text: "A size guide on every product and a WhatsApp button to order.",
            items: [
                "Shopify stores with size guides",
                "WhatsApp order buttons",
                "Product pages made for phones",
                "Tracking set up at launch",
            ],
        },
    ],
    process: [
        { title: "Audit", description: "Instagram, ads and store checked." },
        { title: "Plan", description: "Collections, festival dates and budget mapped." },
        { title: "Launch", description: "Reels, creators and ads go live." },
        { title: "Scale", description: "More money to what sells." },
    ],
    expectations: [
        "Accounts stay in your name",
        "No lock-in contract",
        "A content calendar a month ahead",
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
            question: "When should a clothing brand start Diwali and wedding-season ads in 2027?",
            answer: "Diwali is 29 October, so book creators by 3 September and start ads by 8 October. Drik Panchang's Jaipur wedding dates restart on 10 November: creators by 15 September, ads by 20 October.",
        },
        {
            question: "What should an ethnic wear brand post from August to October, when there are no wedding dates?",
            answer: "Festival looks: Teej, Rakhi, Navratri, Dussehra, Karwa Chauth, then Diwali. Drik Panchang lists no Jaipur wedding dates from August to October 2027.",
        },
        {
            question: "Do you shoot the reels and lookbooks, or do we?",
            answer: "Either works. We can shoot them or use your photos and clips. Video shoots are quoted per project.",
        },
        {
            question: "Can customers order on WhatsApp after seeing an ad?",
            answer: "Yes. A click-to-WhatsApp ad on Instagram or Facebook opens a chat with your shop.",
        },
        {
            question: "How much does a fashion marketing agency in Jaipur or Bengaluru charge?",
            answer: "Plans start at ₹49,999 a month. Ad spend, creator fees and video shoots are extra.",
        },
    ],
    relatedLinks: [
        {
            title: "Social Media Marketing",
            href: "/services/social-media-marketing",
            description: "Content and reels.",
        },
        {
            title: "Influencer Marketing",
            href: "/services/influencer-marketing",
            description: "Creators, with sales tracked.",
        },
        {
            title: "Meta Ads",
            href: "/services/meta-ads",
            description: "Facebook and Instagram.",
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
        title: "Plan your next",
        accent: "festival now.",
        text: "Send your Instagram page. We reply within 24\u00a0hours, and a digital marketing plan for your next festival or wedding months is free.",
    },
    seo: {
        name: "Fashion Marketing Agency in Jaipur and Bengaluru",
        description:
            "Fashion marketing agency in Jaipur and Bengaluru for clothing and ethnic wear brands: reels, creators and Meta and Amazon ads, timed to festival and wedding dates.",
        serviceType: "Fashion brand marketing",
        breadcrumbName: "Fashion",
    },
    story: {
        kicker: "For kurta, kurti, saree and clothing labels",
        lede: "We plan your reels, creators and ads around 2027's festivals and wedding dates. The start dates are below.",
        // 2027 dates and wedding-date counts: Drik Panchang (Jaipur). Holi is
        // printed as 22-23 March because government calendars run a day later.
        visual: {
            type: "season",
            title: "2027 festival and wedding dates, Drik Panchang (Jaipur)",
            months: [
                { month: "Jan", events: ["9 wedding dates"] },
                { month: "Feb", events: ["13 wedding dates"], busy: true },
                { month: "Mar", events: ["7 wedding dates", "Holi 22"] },
                { month: "Apr", events: ["Navratri 7-15", "9 wedding dates"] },
                { month: "May", events: ["Akshaya Tritiya 9", "18 wedding dates"], busy: true },
                { month: "Jun", events: ["16 wedding dates"], busy: true },
                { month: "Jul", events: ["6 wedding dates"] },
                { month: "Aug", events: ["Teej 4", "Rakhi 17"] },
                { month: "Sep", events: ["Navratri from 30"] },
                { month: "Oct", events: ["Dussehra 9", "Karwa Chauth 18", "Diwali 29"], busy: true },
                { month: "Nov", events: ["11 wedding dates"], busy: true },
                { month: "Dec", events: ["7 wedding dates"] },
            ],
        },
        numbers: [
            { value: "100+", label: "clients" },
            { value: "₹100L+", label: "in ad spend managed" },
            { value: "25+", label: "people on the team" },
        ],
        blocks: [
            {
                type: "table",
                title: "2027 start dates",
                intro: "Count back about eight weeks to book creators, and three to start ads.",
                columns: ["2027 date", "Book creators", "Ads live"],
                compact: true,
                rows: [
                    ["Holi, 22-23\u00a0March", "25\u00a0January", "1\u00a0March"],
                    ["Akshaya Tritiya, 9\u00a0May", "14\u00a0March", "18\u00a0April"],
                    ["Teej, 4\u00a0August", "9\u00a0June", "14\u00a0July"],
                    ["Navratri, 30\u00a0September", "5\u00a0August", "9\u00a0September"],
                    ["Diwali, 29\u00a0October", "3\u00a0September", "8\u00a0October"],
                    ["Weddings from 10\u00a0November", "15\u00a0September", "20\u00a0October"],
                ],
            },
            {
                type: "problems",
                tone: "yellow",
                title: "Cut returns and take orders",
                items: [
                    {
                        problem: "COD parcels refused at the door",
                        fix: "ClickPost, a logistics software company, puts the typical COD return-to-origin in fashion and apparel at 21% to 32%. Confirm orders on WhatsApp before you ship.",
                    },
                    {
                        problem: "The size doesn't fit",
                        fix: "Put chest, waist and length in inches on every product.",
                    },
                    {
                        problem: "Questions about fabric and fit",
                        fix: "A WhatsApp button on your store, plus click-to-WhatsApp ads.",
                    },
                ],
            },
            {
                type: "price",
                title: "What it costs",
                text: "Ad spend goes to Meta or Amazon. Creator fees and video shoots are extra.",
            },
            { type: "faq", title: "Questions clothing labels ask" },
            { type: "links", title: "Related" },
        ],
    },
};

export default page;

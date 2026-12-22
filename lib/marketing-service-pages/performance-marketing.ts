import type { ServicePageData } from "./index";

// Content for /services/performance-marketing (formerly /services/ppc, which
// redirects here). The hub for paid ads: Amazon and Meta have their own pages
// (./amazon-ads.ts, ./meta-ads.ts). See ./index.ts for how the page uses it.
// Targets "performance marketing agency in jaipur". Keep "PPC" and
// "Google Ads" in the search title and near the top: the old PPC page had
// Search Console impressions for "ppc agency in jaipur". The page shows
// `story`; the other fields feed cards, llms.txt and other code.
const page: ServicePageData = {
    slug: "performance-marketing",
    path: "/services/performance-marketing",
    title: "Performance Marketing & PPC Agency in Jaipur & Bengaluru",
    titleParts: ["Performance Marketing & PPC Agency", "in Jaipur & Bengaluru"],
    cardTitle: ["Performance", "Marketing"],
    titleSize: "md",
    eyebrow: "Google Ads, PPC, Meta and Amazon",
    summary: "We're a performance marketing agency in Jaipur and Bengaluru. We run Google Ads and Amazon PPC, plus Meta ads, and show you each week what you spent and what came back.",
    cardText: "Google, Meta and Amazon ads on one budget, judged on sales and leads.",
    highlights: [
        "Google Ads, Meta and Amazon ads",
        "PPC campaigns checked every week",
        "Tracking tested before spending more",
        "No lock-ins"
    ],
    image: {
        src: "/ppc1.svg",
        alt: "Performance marketing illustration"
    },
    ctaLabel: "Get a free ads plan",
    resultsLabel: "See a sample budget",
    story: {
        kicker: "PPC, Google Ads, Meta and Amazon",
        lede: "Google Ads, Amazon PPC and Meta ads from one budget. Each week, money moves to whatever brings cheaper sales.",
        visual: {
            type: "budget",
            title: "Where the next rupee goes",
            total: 100000,
            channels: [
                { name: "Amazon", before: 35, after: 45, note: "₹180 an order, so it gets more." },
                { name: "Meta", before: 35, after: 35, note: "₹260 an order, so it stays." },
                { name: "Google Ads", before: 30, after: 20, note: "₹420 an order is too dear, so it's cut back." }
            ]
        },
        numbers: [
            { value: "#1", label: "Best Seller on Amazon for a client" },
            { value: "₹100L+", label: "in ad spend managed" },
            { value: "10+", label: "e-commerce partners" }
        ],
        blocks: [
            {
                type: "table",
                title: "Google, Meta and Amazon: who does what",
                intro: "All three are judged the same way, by what a sale or lead costs you.",
                columns: ["Platform", "Good for", "What we run", "We report"],
                rows: [
                    ["Google Ads", "People searching for it now", "Search, Shopping, Performance Max and YouTube", "Cost per lead or sale"],
                    ["Meta", "Getting noticed, and bringing visitors back", "Reels, carousels, WhatsApp and lead forms", "Cost per order or chat, and ROAS"],
                    ["Amazon", "Shoppers already on Amazon", "Sponsored Products, Sponsored Brands and display ads", "ACoS and sales"]
                ]
            },
            {
                type: "worked",
                title: "Your break-even ROAS comes first",
                intro: "Before any campaign goes live, we agree the most you can pay for a sale.",
                rows: [
                    { label: "Selling price, without GST", value: "₹1,000" },
                    { label: "Product, packing, shipping and fees", value: "₹600" },
                    { label: "Left for ads on each sale", value: "₹400" },
                    { label: "Break-even ACoS on Amazon", value: "40%" },
                    { label: "Break-even ROAS on Google and Meta, tracked without GST", value: "2.5x", strong: true }
                ],
                note: "Example figures. If your Pixel or Google tag sends order totals with 18% GST, break-even is about 2.95x. Returns push it higher."
            },
            {
                // Week 1 and week 5 are the two bars in the hero's budget picture.
                type: "month",
                title: "Your first month of ads",
                tone: "yellow",
                steps: [
                    {
                        when: "Before launch",
                        title: "Sums and tracking",
                        text: "We work out your break-even and test that each platform records sales and leads."
                    },
                    {
                        when: "Week 1",
                        title: "Go live small",
                        text: "Keywords, audiences and ads start on small budgets. You get a list of landing page fixes."
                    },
                    {
                        when: "Weeks 2 to 4",
                        title: "Stop the waste",
                        text: "We block searches that spend and don't sell. On Amazon a term gets at least 20 clicks first, as Amazon advises."
                    },
                    {
                        when: "Week 5",
                        title: "Move the money",
                        text: "With four weeks of results, we change the split. The platform with the dearest orders gives up money."
                    }
                ]
            },
            {
                type: "price",
                title: "What it costs",
                text: "Your ad money is extra. It goes from your own accounts straight to Google, Meta or Amazon."
            },
            { type: "faq", title: "PPC questions" },
            { type: "links", title: "Related" }
        ]
    },
    audience: [
        {
            title: "Online stores and D2C brands",
            text: "Amazon, Meta and Google Shopping ads, judged on sales."
        },
        {
            title: "Businesses that need leads soon",
            text: "Google search and lead ads can start as soon as they're approved."
        },
        {
            title: "Companies selling to companies",
            text: "Google search ads in the words your buyers type."
        }
    ],
    deliverables: [
        {
            title: "Channel and budget planning",
            heading: ["One Budget", "Across Platforms"],
            image: "/ppc2.svg",
            text: "Which platform gets how much, and why.",
            items: [
                "Break-even and a target cost per sale or lead",
                "Keyword, audience and competitor research",
                "A budget split by platform",
                "Every step from click to payment checked"
            ]
        },
        {
            title: "Ads and copy",
            heading: ["Ads", "& Copy"],
            image: "/ppc3.svg",
            text: "Ads in the words your buyers type.",
            items: [
                "Search ads for buying searches",
                "Reels, carousels and photo ads for Meta",
                "Amazon titles, images and copy checked",
                "New versions tested against each other"
            ]
        },
        {
            title: "Platforms we run",
            heading: ["Platforms", "We Run"],
            image: "/ppc4.svg",
            text: "Google, Meta and Amazon.",
            items: [
                "Google Search and Shopping",
                "Performance Max and YouTube",
                "Meta ads on Facebook and Instagram",
                "Amazon Sponsored Products, Brands and display ads"
            ]
        },
        {
            title: "Bids and budgets",
            heading: ["Bids", "& Budgets"],
            image: "/ppc5.svg",
            text: "Checked every week to stop waste.",
            items: [
                "Search term reports read every week",
                "Wasteful searches and placements blocked",
                "Bids set by device, location and time",
                "Money moved to what sells"
            ]
        },
        {
            title: "Tracking and reporting",
            heading: ["Tracking", "& Weekly Report"],
            image: "/ppc6.svg",
            text: "Money spent, sales or leads, and the cost of each.",
            items: [
                "Conversion tracking tested first",
                "Weekly and monthly reports",
                "ROAS, ACoS and cost per lead",
                "What we'll change next"
            ]
        }
    ],
    process: [
        {
            title: "Sums",
            description: "We learn your price and margin, and work out what a sale or lead can cost."
        },
        {
            title: "Set up",
            description: "Campaigns, keywords, audiences and tracking, with landing page fixes listed."
        },
        {
            title: "Launch",
            description: "Go live on small budgets and compare ads, searches and audiences."
        },
        {
            title: "Every week",
            description: "Block waste and move money to what sells."
        }
    ],
    expectations: [
        "One budget across your platforms, moved to what sells.",
        "Conversion tracking tested before the budget grows.",
        "A weekly report: money spent, sales or leads, cost of each.",
        "No lock-in: your ad accounts stay in your name."
    ],
    pricing: {
        from: "₹49,999 a month"
    },
    caseStudies: {
        services: [
            "ads"
        ],
        title: "Ad Campaigns",
        linkLabel: "See all ad campaigns"
    },
    faqs: [
        {
            question: "Is performance marketing the same as PPC?",
            answer: "Close. PPC means paying for clicks. Performance marketing judges every ad rupee by sales or leads, however the platform bills."
        },
        {
            question: "Should we start with Google, Meta or Amazon ads?",
            answer: "If you sell on Amazon, start there. If people search for what you do, start with Google. If they need to see it before they want it, start with Meta."
        },
        {
            question: "How much budget do Google Ads and Amazon ads need?",
            answer: "It depends on your click costs and what a sale is worth. The free plan gives a starting figure. For a Sponsored Products campaign, Amazon recommends at least ₹500 a day."
        },
        {
            question: "How much does a performance marketing company charge in India?",
            answer: "Ours starts at ₹49,999 a month, with ad spend paid separately. The final figure depends on how many platforms and campaigns you need."
        },
        {
            question: "How soon will we see sales or leads?",
            answer: "Ads start once the platform approves them. Amazon suggests two to three weeks for a new Sponsored Products campaign to gather enough data. Results also depend on a decent landing page and working tracking."
        },
        {
            question: "Can you run Google Ads for a local business in Jaipur or Bengaluru?",
            answer: "Yes. We can target your ads to people in the areas you serve, at the hours you can answer the phone, and count calls as leads."
        }
    ],
    relatedLinks: [
        {
            title: "Amazon Ads",
            href: "/services/amazon-ads",
            description: "Ads inside Amazon search and product pages."
        },
        {
            title: "Meta Ads",
            href: "/services/meta-ads",
            description: "Facebook and Instagram ads with Reels and lead forms."
        },
        {
            title: "Amazon ACoS calculator",
            href: "/services/amazon-ads/acos-calculator",
            description: "Free. Work out the ACoS you can afford."
        },
        {
            title: "Web Development",
            href: "/services/web-development",
            description: "Landing pages for paid clicks."
        },
        {
            title: "Our Jaipur office",
            href: "/locations/jaipur",
            description: "C Scheme, near Ahinsa Circle."
        },
        {
            title: "Our Bengaluru office",
            href: "/locations/bengaluru",
            description: "HSR Layout, 27th Main Road."
        }
    ],
    relatedArticles: [
        {
            title: "Building Data-Driven PPC Campaigns",
            href: "/blog/building-data-driven-ppc-campaigns-the-modern-roi-framework",
            category: "Campaign ROI",
            description: "How to plan PPC campaigns around the numbers."
        },
        {
            title: "What PPC Services Include: The Video Edge",
            href: "/blog/what-is-included-in-ppc-advertising-services-the-video-edge",
            category: "PPC Deliverables",
            description: "What PPC services cover, including video ads."
        }
    ],
    closing: {
        title: "Start with",
        accent: "your margin.",
        text: "Send your budget and margin. We reply within 24\u00a0hours, then send a free plan: where to start and the cost per sale we'd aim for.",
    },
    seo: {
        name: "Performance Marketing and PPC Services",
        description: "Performance marketing agency in Jaipur and Bengaluru: Google Ads and PPC, Meta ads and Amazon Ads, with tracking tested first and weekly reports on sales, leads and ROAS.",
        serviceType: "Performance Marketing",
        breadcrumbName: "Performance Marketing"
    }
};

export default page;

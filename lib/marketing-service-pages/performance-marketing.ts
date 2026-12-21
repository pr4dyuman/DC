import type { ServicePageData } from "./index";

// Content for /services/performance-marketing (formerly /services/ppc, which
// redirects here). The hub for paid ads: Amazon and Meta have their own pages
// (./amazon-ads.ts, ./meta-ads.ts). See ./index.ts for how the page uses it.
const page: ServicePageData = {
    slug: "performance-marketing",
    path: "/services/performance-marketing",
    title: "Performance Marketing in Jaipur & Bengaluru",
    titleParts: ["Performance Marketing", "in Jaipur & Bengaluru"],
    cardTitle: ["Performance", "Marketing"],
    titleSize: "md",
    eyebrow: "Google, Meta and Amazon ads",
    summary: "Ads on Google, Meta (Facebook and Instagram) and Amazon, planned around one number: what each rupee brings back. We plan the budget across channels, make the ads, tune bids every week, and report on sales, leads and return on ad spend.",
    cardText: "Amazon, Meta and Google ads run for sales and leads, not clicks. One team splits the budget across channels and shows what each rupee brought back.",
    highlights: [
        "Amazon, Meta and Google ads",
        "Tracking checked before spend scales",
        "Weekly and monthly reports",
        "No lock-ins"
    ],
    image: {
        src: "/ppc1.svg",
        alt: "Performance marketing illustration"
    },
    ctaLabel: "Get a free ads plan",
    resultsLabel: "See ad campaigns",
    audience: [
        {
            title: "Online stores and D2C brands",
            text: "Amazon, Meta and Google Shopping campaigns that bring buyers to your products and track every sale back to the ad."
        },
        {
            title: "Businesses that need leads now",
            text: "When you want enquiries this month, not in six months, search and lead ads put you in front of buyers right away."
        },
        {
            title: "B2B companies",
            text: "Search and LinkedIn campaigns that reach decision-makers and fill your sales pipeline."
        }
    ],
    deliverables: [
        {
            title: "Channel and budget planning",
            heading: ["One Plan", "Across Channels"],
            image: "/ppc2.svg",
            text: "Research, campaign structure and a budget split across Amazon, Meta and Google, set by where your buyers are.",
            items: [
                "Keyword, audience and competitor research",
                "A budget split by channel, with a target cost per sale or lead",
                "Campaign structure built around your products and margins",
                "Audience segments for new buyers and returning ones",
                "A conversion path mapped from ad to sale"
            ]
        },
        {
            title: "Ads & copywriting",
            heading: ["Ad Creation", "& Copywriting"],
            image: "/ppc3.svg",
            text: "Ads that match what people search for and give them a reason to click.",
            items: [
                "Search ads written around buyer intent",
                "Reels, carousels and static creatives for Meta",
                "Product titles, images and copy checked for Amazon ads",
                "A/B tests of headlines, offers and creatives",
                "Landing page recommendations for better conversion rates"
            ]
        },
        {
            title: "Platforms we run",
            heading: ["Platform", "Mastery"],
            image: "/ppc4.svg",
            text: "Amazon, Meta, Google, LinkedIn and Microsoft: wherever your buyers are.",
            items: [
                "Amazon Ads: Sponsored Products, Brands and Display",
                "Meta ads on Facebook and Instagram",
                "Google Ads: Search, Shopping, Performance Max and YouTube",
                "LinkedIn Ads for B2B targeting",
                "Microsoft Advertising (Bing)"
            ]
        },
        {
            title: "Bidding & optimisation",
            heading: ["Bid Management", "& Optimization"],
            image: "/ppc5.svg",
            text: "Bids, budgets and negative keywords reviewed every week to cut wasted spend.",
            items: [
                "Automated and manual bidding strategies",
                "Bids adjusted by device, location and time of day",
                "Negative keywords and placements to stop wasted spend",
                "Budget moved to the campaigns that sell",
                "Search term and placement reports reviewed weekly"
            ]
        },
        {
            title: "Tracking & reporting",
            heading: ["Transparent", "Analytics & Reporting"],
            image: "/ppc6.svg",
            text: "No vanity metrics: reports on sales, leads and return on ad spend.",
            items: [
                "Conversion tracking checked before budgets grow",
                "Weekly and monthly reports with next steps",
                "ROAS, ACoS and cost per lead by channel",
                "One view of what each channel brought back",
                "Ongoing recommendations for campaign improvements"
            ]
        }
    ],
    process: [
        {
            title: "Research",
            description: "Study your goals, margins, competitors, search demand and audiences, and decide which channels get the budget."
        },
        {
            title: "Setup",
            description: "Build campaigns, ad groups, keywords, audiences and tracking, and recommend landing page fixes before spend starts."
        },
        {
            title: "Launch",
            description: "Go live with clear tests across copy, creative, bids, placements, devices and locations."
        },
        {
            title: "Optimize",
            description: "Review results every week, cut wasted spend, move budget to what sells and scale the winners."
        }
    ],
    expectations: [
        "Conversion tracking is checked before budget is scaled.",
        "Reports focus on sales, leads, ROAS, ACoS and wasted spend, not vanity clicks.",
        "Search terms, audiences, placements and creatives are reviewed every week.",
        "Budget moves between Amazon, Meta and Google based on what brings sales."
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
            question: "What is performance marketing?",
            answer: "Advertising that is paid for and judged by results: sales, leads and return on ad spend. We run it on Amazon, Meta (Facebook and Instagram) and Google, and report what each channel brought back."
        },
        {
            question: "Which advertising platforms do you manage?",
            answer: "Amazon Ads, Meta ads on Facebook and Instagram, Google Ads (Search, Shopping, Performance Max and YouTube), LinkedIn Ads and Microsoft Advertising, when they fit the business goal."
        },
        {
            question: "How quickly can ads start bringing in sales or leads?",
            answer: "Ads can start sending traffic as soon as campaigns are approved and live. Strong results still depend on targeting, budget, product pages or landing pages, tracking and weekly optimisation."
        },
        {
            question: "How do you measure success?",
            answer: "We track what connects ad spend to business results: sales, cost per lead, conversion rate, ROAS, ACoS on Amazon, wasted spend and lead quality, campaign by campaign."
        },
        {
            question: "How much does performance marketing cost?",
            answer: "Plans start from ₹49,999 a month. The final price depends on your goals, the platforms you need and how much you want to spend on ads. We price each plan after a free consultation, and you see the full plan and price before any campaign goes live."
        },
        {
            question: "Can you run Google Ads for a local business in Jaipur or Bengaluru?",
            answer: "Yes. Campaigns can focus on people searching near your business, with bids adjusted by location, device and time of day, so shops, clinics and service firms reach nearby customers who are ready to buy."
        },
        {
            question: "Will I be able to see results while campaigns run?",
            answer: "Yes. Every client gets a login to Agency OS, our project portal, and our reports focus on sales, leads and return on ad spend rather than vanity metrics."
        }
    ],
    relatedLinks: [
        {
            title: "Amazon Ads",
            href: "/services/amazon-ads",
            description: "Sponsored Products, Brands and Display campaigns that push products up Amazon's rankings."
        },
        {
            title: "Meta Ads",
            href: "/services/meta-ads",
            description: "Facebook and Instagram ads built on Reels, retargeting and lead forms."
        },
        {
            title: "Web Development",
            href: "/services/web-development",
            description: "Landing pages that turn paid clicks into real enquiries."
        },
        {
            title: "SEO Services",
            href: "/services/seo",
            description: "Balance paid acquisition with compounding organic visibility."
        }
    ],
    relatedArticles: [
        {
            title: "Building Data-Driven PPC Campaigns",
            href: "/blog/building-data-driven-ppc-campaigns-the-modern-roi-framework",
            category: "Campaign ROI",
            description: "Build transparent, data-driven PPC campaigns that pair clean data analysis with performance creative."
        },
        {
            title: "What PPC Services Include: The Video Edge",
            href: "/blog/what-is-included-in-ppc-advertising-services-the-video-edge",
            category: "PPC Deliverables",
            description: "See what PPC advertising services include, from video-integrated deliverables to platform management."
        },
        {
            title: "Conversion Funnel Mapping And Optimization",
            href: "/blog/conversion-funnel-mapping-and-optimization-to-stop-leaks",
            category: "Conversion Paths",
            description: "Map your conversion funnel, track leaks in GA4, analyze behavior, and optimize touchpoints for conversions."
        }
    ],
    closing: {
        title: "Ready to make every rupee",
        accent: "of ad spend count?",
        text: "Tell us what you sell and what you spend today. We will send a free plan for Amazon, Meta and Google ads, with the numbers we would aim for."
    },
    seo: {
        name: "Performance Marketing Services",
        description: "Performance marketing from Digital Corvids in Jaipur and Bengaluru: Amazon Ads, Meta ads on Facebook and Instagram, and Google Ads, with tracking, weekly optimisation and reports on sales, leads and ROAS.",
        serviceType: "Performance Marketing",
        breadcrumbName: "Performance Marketing"
    }
};

export default page;

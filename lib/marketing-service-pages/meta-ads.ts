import type { ServicePageData } from "./index";

// Content for /services/meta-ads: Facebook and Instagram ads. See ./index.ts
// for how the page uses it.
const page: ServicePageData = {
    slug: "meta-ads",
    path: "/services/meta-ads",
    title: "Meta Ads in Jaipur & Bengaluru",
    titleParts: ["Meta Ads", "in Jaipur & Bengaluru"],
    cardTitle: ["Meta", "Ads"],
    titleSize: "md",
    eyebrow: "Facebook and Instagram ads",
    summary: "Facebook and Instagram ads that find new buyers, bring back people who visited, and turn Reels into sales and enquiries. We plan the audiences, make the creatives, run the tests every week and report on sales, leads and return on ad spend.",
    cardText: "Facebook and Instagram ads built on Reels, retargeting and lead forms, tested every week and measured on sales and leads.",
    highlights: [
        "Facebook and Instagram ads",
        "Reels, carousels and static creatives",
        "Meta Pixel and Conversions API checked",
        "No lock-ins"
    ],
    image: {
        src: "/smm3.svg",
        alt: "Meta ads illustration"
    },
    ctaLabel: "Get a free Meta ads plan",
    resultsLabel: "See ad campaigns",
    audience: [
        {
            title: "D2C and online stores",
            text: "Catalogue, Reels and retargeting campaigns that bring buyers back to the products they looked at."
        },
        {
            title: "Local businesses",
            text: "Lead forms, WhatsApp and call campaigns that reach people near your shop, clinic or showroom."
        },
        {
            title: "Launches and offers",
            text: "Short campaigns that get a new product, collection or sale in front of the right people fast."
        }
    ],
    deliverables: [
        {
            title: "Audiences and funnel",
            heading: ["Audiences", "& Funnel Plan"],
            image: "/ppc2.svg",
            text: "Who sees which ad, from first view to purchase, with a budget for each stage.",
            items: [
                "New-buyer audiences built from interests and lookalikes",
                "Retargeting for site visitors, video viewers and past buyers",
                "Budget split across reach, consideration and sales",
                "Exclusions so buyers do not keep seeing the same ad",
                "Offers and messages planned for each stage"
            ]
        },
        {
            title: "Creatives",
            heading: ["Creatives", "That Stop The Scroll"],
            image: "/smm2.svg",
            text: "Reels, carousels and static ads made for the feed, Stories and Reels placements.",
            items: [
                "Hooks written for the first three seconds",
                "Reels and short videos edited for each placement",
                "Carousels and catalogue ads for product ranges",
                "Variations of headlines, offers and visuals to test",
                "Creative refreshed before results start to fade"
            ]
        },
        {
            title: "Lead and sales campaigns",
            heading: ["Leads", "& Sales Campaigns"],
            image: "/smm5.svg",
            text: "Campaigns set to the result you want, not just likes and reach.",
            items: [
                "Sales campaigns with catalogue and Advantage+ options",
                "Instant lead forms with qualifying questions",
                "Click-to-WhatsApp and call campaigns",
                "Offer and landing page recommendations",
                "Lead quality checked with your sales team"
            ]
        },
        {
            title: "Tracking and reporting",
            heading: ["Tracking", "& Honest Reports"],
            image: "/ppc6.svg",
            text: "Meta Pixel and Conversions API checked, so the numbers you see are real.",
            items: [
                "Meta Pixel and Conversions API set up or checked",
                "Purchase and lead events tested before spend scales",
                "Weekly reports on sales, cost per lead and ROAS",
                "Creative-by-creative results, so winners get the budget",
                "Monthly plan for the next round of tests"
            ]
        }
    ],
    process: [
        {
            title: "Audit",
            description: "Review your ad account, pixel, past campaigns, creatives and competitors, and agree the target cost per sale or lead."
        },
        {
            title: "Plan",
            description: "Set audiences, offers, budgets and the first creatives to test across Facebook and Instagram."
        },
        {
            title: "Launch",
            description: "Go live with clear tests, check tracking on day one and watch early results closely."
        },
        {
            title: "Scale",
            description: "Every week, cut what does not sell, refresh creatives and move budget to the ads that work."
        }
    ],
    expectations: [
        "Pixel and Conversions API are checked before budget is scaled.",
        "Reports focus on sales, leads, cost per result and ROAS, not likes.",
        "New creatives are tested every month so results do not fade.",
        "Ads stay in your own ad account, so you keep the history."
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
            question: "What are Meta ads?",
            answer: "Ads on Facebook, Instagram, Messenger and Meta's partner apps, bought through Meta Ads Manager. They can show in feeds, Stories and Reels, and can be set to bring sales, leads, messages or calls."
        },
        {
            question: "Facebook or Instagram: which works better?",
            answer: "It depends on who buys from you. Most campaigns run on both and let Meta show each ad where it performs best; we check the results by placement and move budget accordingly."
        },
        {
            question: "How much should I spend on Meta ads?",
            answer: "Enough for Meta to learn which people buy: usually a daily budget several times your target cost per sale or lead. We suggest a starting budget in your free plan, and your ad spend is paid straight to Meta, separate from our fee."
        },
        {
            question: "How much does Meta ads management cost?",
            answer: "Plans start from ₹49,999 a month. The final price depends on your goals, how many campaigns and creatives you need, and your ad budget. You see the full plan and price before anything goes live."
        },
        {
            question: "Do you make the ad creatives?",
            answer: "Yes. We write the hooks and copy and produce Reels, carousels and static ads, or work with the photos and videos you already have."
        },
        {
            question: "Can Meta ads bring leads on WhatsApp?",
            answer: "Yes. Click-to-WhatsApp campaigns open a chat with your business, and instant lead forms collect details without leaving Facebook or Instagram."
        }
    ],
    relatedLinks: [
        {
            title: "Performance Marketing",
            href: "/services/performance-marketing",
            description: "One plan and budget across Amazon, Meta and Google ads."
        },
        {
            title: "Amazon Ads",
            href: "/services/amazon-ads",
            description: "Sponsored Products, Brands and Display campaigns that push products up Amazon's rankings."
        },
        {
            title: "Social Media Marketing",
            href: "/services/social-media-marketing",
            description: "Organic content that keeps the audience your ads bring in."
        },
        {
            title: "Influencer Marketing",
            href: "/services/influencer-marketing",
            description: "Creator content you can run as ads once it proves itself."
        }
    ],
    relatedArticles: [
        {
            title: "How To Scale Influencer Content With Paid Media",
            href: "/blog/how-to-scale-influencer-content-with-paid-media-playbook",
            category: "Paid Social",
            description: "Turn creator content into paid ads that keep working after the post."
        },
        {
            title: "Building Data-Driven PPC Campaigns",
            href: "/blog/building-data-driven-ppc-campaigns-the-modern-roi-framework",
            category: "Campaign ROI",
            description: "Build transparent, data-driven campaigns that pair clean data analysis with performance creative."
        },
        {
            title: "Conversion Funnel Mapping And Optimization",
            href: "/blog/conversion-funnel-mapping-and-optimization-to-stop-leaks",
            category: "Conversion Paths",
            description: "Map your conversion funnel, find the leaks and fix the steps where buyers drop off."
        }
    ],
    closing: {
        title: "Ready to turn Reels",
        accent: "into sales?",
        text: "Tell us what you sell and who buys it. We will send a free Meta ads plan with audiences, creatives and a starting budget."
    },
    seo: {
        name: "Meta Ads Management (Facebook and Instagram Ads)",
        description: "Facebook and Instagram ads managed by Digital Corvids in Jaipur and Bengaluru: audiences, Reels and carousel creatives, lead and sales campaigns, Pixel and Conversions API tracking, and weekly reports.",
        serviceType: "Social Media Advertising",
        breadcrumbName: "Meta Ads"
    }
};

export default page;

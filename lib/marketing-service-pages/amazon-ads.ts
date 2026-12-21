import type { ServicePageData } from "./index";

// Content for /services/amazon-ads, our strongest service. Unlike the other
// service pages it has its own design (components/marketing/services/
// AmazonAdsPage.jsx), which also uses AMAZON_ADS_DETAILS below. The fields
// here still feed the service cards, menus, pricing, FAQs and search data.
//
// The #1 Best Seller result is the owner's; the brand's name stays off the
// site until they say otherwise. Sample numbers on the page are marked
// "Example".
const page: ServicePageData = {
    slug: "amazon-ads",
    path: "/services/amazon-ads",
    title: "Amazon Ads Agency in Jaipur",
    titleParts: ["Amazon Ads", "Agency in Jaipur"],
    cardTitle: ["Amazon", "Ads"],
    titleSize: "md",
    eyebrow: "Our strongest service",
    summary: "Sponsored Products, Sponsored Brands and Sponsored Display campaigns that put your products at the top of Amazon search, keep your ACoS in check and push your Best Seller Rank up. We have taken a client's product to #1 Best Seller in its category.",
    cardText: "Sponsored Products, Brands and Display campaigns that push products up Amazon search and the Best Seller ranks. Our strongest service.",
    highlights: [
        "#1 Best Seller result for a client",
        "Sponsored Products, Brands and Display",
        "Weekly ad cost and sales reports",
        "No lock-ins"
    ],
    image: {
        src: "/amazon-ads.svg",
        alt: "Amazon ads illustration"
    },
    ctaLabel: "Get a free Amazon ads audit",
    resultsLabel: "See the #1 result",
    audience: [
        {
            title: "D2C brands on Amazon",
            text: "Brands selling their own products on Amazon that want more orders from search, not just more clicks."
        },
        {
            title: "New product launches",
            text: "Launch campaigns that build sales history and rank, so a new listing does not sit on page five."
        },
        {
            title: "Accounts overspending on ads",
            text: "Spending too much per sale? We restructure campaigns, cut the search terms that never convert and move budget to the ones that do."
        }
    ],
    deliverables: [
        {
            title: "Sponsored Products",
            heading: ["Sponsored", "Products"],
            image: "/ppc4.svg",
            text: "Ads for single products in search results and on product pages, where most Amazon sales start.",
            items: [
                "Automatic campaigns to find the searches that sell",
                "Exact, phrase and broad keyword campaigns",
                "Product targeting on competitor and category pages",
                "Winning search terms moved into their own campaigns",
                "Negative keywords to stop wasted clicks"
            ]
        },
        {
            title: "Sponsored Brands",
            heading: ["Sponsored", "Brands"],
            image: "/ppc3.svg",
            text: "Your logo, a headline and several products at the top of search, plus video ads.",
            items: [
                "Headline ads with your logo and best sellers",
                "Sponsored Brands video in search results",
                "Traffic sent to your Brand Store or a product collection",
                "Brand and category searches targeted separately",
                "Headlines and creatives tested against each other"
            ]
        },
        {
            title: "Sponsored Display",
            heading: ["Sponsored", "Display"],
            image: "/ppc5.svg",
            text: "Reach shoppers who viewed your products, or similar ones, on and off Amazon.",
            items: [
                "Retargeting shoppers who viewed but did not buy",
                "Audiences of shoppers in your category",
                "Your own product pages defended from competitors",
                "Placements on competitor product pages",
                "Budget limits so display never eats search budget"
            ]
        },
        {
            title: "Listings that convert",
            heading: ["Listings", "That Convert"],
            image: "/ppc2.svg",
            text: "Ads only work if the product page sells, so we check what shoppers see after the click.",
            items: [
                "Title, bullet point and description recommendations",
                "Backend search terms filled with tested keywords",
                "Image and A+ content suggestions",
                "Price, coupon and deal timing advice",
                "Review and rating gaps flagged before spend scales"
            ]
        },
        {
            title: "Bids, budgets and reporting",
            heading: ["Bids, Budgets", "& Reporting"],
            image: "/ppc6.svg",
            text: "Bids changed every week and a report built on ACoS, TACoS and sales.",
            items: [
                "Bids set by keyword, placement and target ACoS",
                "Budgets paced so best sellers do not run out by noon",
                "Placement and time-of-day adjustments",
                "Weekly ACoS, TACoS, ROAS and sales by product",
                "Organic rank and Best Seller Rank tracked for key products"
            ]
        }
    ],
    process: [
        {
            title: "Audit",
            description: "Review your ad account, search term reports, listings, ACoS by campaign and competitors, and agree targets for ACoS and sales."
        },
        {
            title: "Restructure",
            description: "Rebuild campaigns by product and match type, add negative keywords, and fix the listings that lose sales after the click."
        },
        {
            title: "Launch & harvest",
            description: "Run automatic campaigns to find new searches, move the winners into manual campaigns and cut the ones that do not sell."
        },
        {
            title: "Scale",
            description: "Every week, adjust bids and budgets, push the products that are climbing, and grow sales without letting ACoS run away."
        }
    ],
    expectations: [
        "Campaigns stay in your own Amazon account; you keep full control.",
        "Weekly reports on sales, ACoS, TACoS and ROAS, product by product.",
        "Search terms reviewed every week to cut wasted spend.",
        "Listings checked before budgets grow, so clicks turn into orders."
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
            question: "What is Amazon PPC?",
            answer: "Pay-per-click ads inside Amazon: Sponsored Products, Sponsored Brands and Sponsored Display. You pay when a shopper clicks, and the ads show in search results and on product pages, where people are already looking to buy."
        },
        {
            question: "What is ACoS (advertising cost of sales), and what is a good one?",
            answer: "ACoS (advertising cost of sales) is ad spend divided by the sales those ads brought in. A good ACoS depends on your margin: if you make 40% on a product, an ACoS under 40% is profitable. We set a target ACoS for each product from its margin."
        },
        {
            question: "What is TACoS (total advertising cost of sales)?",
            answer: "Total advertising cost of sales: ad spend divided by all your sales, including organic ones. When ads push a product up the rankings, organic sales grow and TACoS falls, which shows the ads are building the brand, not just buying orders."
        },
        {
            question: "Can Amazon ads improve my Best Seller Rank?",
            answer: "They can. More sales lift a product's sales history, which Amazon uses for its Best Seller Rank and search position. We have taken a client's product to #1 Best Seller in its category."
        },
        {
            question: "How much does Amazon ads management cost?",
            answer: "Plans start from ₹49,999 a month. The final price depends on how many products you advertise and your ad budget. Your ad spend is paid to Amazon directly, separate from our fee, and you see the full plan and price before anything changes."
        },
        {
            question: "Do you need access to my seller account?",
            answer: "We need user access to your Amazon advertising console, and sales reports if you share them. The account stays yours, and you can remove our access at any time."
        },
        {
            question: "How soon will I see results?",
            answer: "Changes to bids and negative keywords show within days. Gains in ranking usually take a few weeks of steady sales. Weekly reports show the trend as it happens."
        }
    ],
    relatedLinks: [
        {
            title: "Performance Marketing",
            href: "/services/performance-marketing",
            description: "One plan and budget across Amazon, Meta and Google ads."
        },
        {
            title: "Meta Ads",
            href: "/services/meta-ads",
            description: "Facebook and Instagram ads that send buyers to your Amazon listings or your store."
        },
        {
            title: "Influencer Marketing",
            href: "/services/influencer-marketing",
            description: "Creator content and reviews that give shoppers a reason to choose your product."
        }
    ],
    relatedArticles: [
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
        title: "Ready to climb",
        accent: "Amazon's rankings?",
        text: "Send us your store or product link. We will audit your Amazon ads for free and show where the budget leaks and where sales can grow."
    },
    seo: {
        name: "Amazon Ads Management (Amazon PPC)",
        description: "Amazon Ads agency in Jaipur: Sponsored Products, Sponsored Brands and Sponsored Display campaigns, listing recommendations, weekly bid management, and reports on ACoS, TACoS and sales.",
        serviceType: "Amazon Advertising",
        breadcrumbName: "Amazon Ads"
    }
};

/** Extra content for the Amazon page's own design. */
export const AMAZON_ADS_DETAILS = {
    proof: {
        stat: "#1",
        label: "Best Seller",
        text: "We have taken a client's product to #1 Best Seller in its Amazon category.",
        note: "The brand's name stays private."
    },
    /**
     * What the main Amazon numbers mean, in plain words. Shown in mixed case:
     * in capitals "TACoS" reads as a food, which is also why the FAQs and
     * highlights (set in capitals) spell the terms out or avoid them.
     */
    metrics: [
        { term: "ACoS", meaning: "Ad spend ÷ the sales those ads brought. We set a target for each product from its margin." },
        { term: "TACoS", meaning: "Ad spend ÷ all sales. It falls as ads lift organic sales, the sign of real growth." },
        { term: "ROAS", meaning: "Ad sales ÷ ad spend: how many rupees each rupee of ads brought back." },
        { term: "Best Seller Rank", meaning: "Your product's rank in its category, tracked every week for key products." },
        { term: "Organic Rank", meaning: "Where a product shows for its main searches without paying for the click." },
        { term: "Conversion Rate", meaning: "Orders ÷ clicks. A low one means the listing, not the ad, needs work." }
    ],
    /** A made-up weekly report for the page's "Example" panel. */
    exampleReport: [
        { label: "ACoS", value: "18.4%", trend: "down" },
        { label: "TACoS", value: "7.9%", trend: "down" },
        { label: "ROAS", value: "5.4x", trend: "up" },
        { label: "Orders", value: "+38%", trend: "up" }
    ],
    /** Bar heights (0-100) for the example report's weekly sales chart. */
    exampleWeeks: [34, 41, 39, 52, 58, 63, 71, 84],
    listingChecks: [
        { label: "Title has the main search terms", ok: true },
        { label: "Five benefit-led bullet points", ok: true },
        { label: "Seven images, including lifestyle shots", ok: false },
        { label: "A+ content with a comparison chart", ok: true },
        { label: "Rating above 4 stars with recent reviews", ok: false }
    ]
};

export default page;

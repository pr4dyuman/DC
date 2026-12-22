import type { ServicePageData } from "./index";

// Content for /services/amazon-ads, our strongest service. Unlike the other
// service pages it has its own design (components/marketing/services/
// AmazonAdsPage.jsx), which also uses AMAZON_ADS_DETAILS below. The fields
// here still feed the service cards, menus, pricing, FAQs and search data.
// The page leads with numbers and keeps its text short, as the owner asked.
//
// The #1 Best Seller result is the owner's; the brand's name stays off the
// site until they say otherwise. Sample numbers on the page are marked
// "Example". Amazon renamed Sponsored Display to "display ads"; the rules and
// figures quoted here are from Amazon Ads' own guides.
const page: ServicePageData = {
    slug: "amazon-ads",
    path: "/services/amazon-ads",
    title: "Amazon Ads Agency in Jaipur & Bengaluru",
    titleParts: ["Amazon Ads Agency", "in Jaipur & Bengaluru"],
    cardTitle: ["Amazon", "Ads"],
    titleSize: "md",
    eyebrow: "Amazon PPC management",
    summary: "We run Sponsored Products, Sponsored Brands and display ads for brands that sell on Amazon, and check them every week. One client's product reached #1 Best Seller in its category.",
    cardText: "Sponsored Products, Sponsored Brands and display ads, checked every week. One client's product reached #1 Best Seller in its category.",
    highlights: [
        "#1 Best Seller result for a client",
        "Sponsored Products, Brands and display ads",
        "Weekly ad cost and sales reports",
        "No lock-in contract"
    ],
    image: {
        src: "/amazon-ads.svg",
        alt: "Amazon ads illustration"
    },
    ctaLabel: "Free Amazon ads audit",
    resultsLabel: "See the client result",
    audience: [
        {
            title: "D2C brands on Amazon",
            text: "Brands selling their own products that want more orders from Amazon search."
        },
        {
            title: "New product launches",
            text: "Launch campaigns that get a new listing seen and start its sales history."
        },
        {
            title: "Accounts overspending on ads",
            text: "We block the search terms that don't sell and move the budget to the ones that do."
        }
    ],
    deliverables: [
        {
            title: "Sponsored Products",
            heading: ["Sponsored", "Products"],
            image: "/ppc4.svg",
            text: "Ads for one product, shown in search results and on product pages.",
            items: [
                "Automatic campaigns to find the searches that sell",
                "Exact, phrase and broad keyword campaigns",
                "Product targeting on competitor and category pages",
                "Searches that sell moved into their own campaigns",
                "Negative keywords to stop wasted clicks"
            ]
        },
        {
            title: "Sponsored Brands",
            heading: ["Sponsored", "Brands"],
            image: "/ppc3.svg",
            text: "Your logo, a headline and several products in search results, plus video.",
            items: [
                "Headline ads with your logo and best sellers",
                "Sponsored Brands video in search results",
                "Traffic sent to your Brand Store or a product collection",
                "Brand and category searches targeted separately",
                "Headlines and creatives tested against each other"
            ]
        },
        {
            title: "Display ads",
            heading: ["Display", "Ads"],
            image: "/ppc5.svg",
            text: "Formerly Sponsored Display. Reaches shoppers on and off Amazon, including people who viewed your product.",
            items: [
                "Retargeting shoppers who viewed but did not buy",
                "Audiences of shoppers in your category",
                "Ads on your own product pages, to compete for spots a rival would otherwise take",
                "Placements on competitor product pages",
                "A separate budget, so display doesn't eat into search"
            ]
        },
        {
            title: "Your listings",
            heading: ["Your", "Listings"],
            image: "/ppc2.svg",
            text: "Ads only work if the product page sells, so we check what shoppers see after the click.",
            items: [
                "Title, bullet point and description recommendations",
                "Backend search terms filled with tested keywords",
                "Image and A+ content suggestions",
                "Price, coupon and deal timing advice",
                "Review and rating gaps flagged before spend grows"
            ]
        },
        {
            title: "Bids, budgets and reporting",
            heading: ["Bids, Budgets", "& Reporting"],
            image: "/ppc6.svg",
            text: "Bids changed every week, with a report on ACoS, TACoS and sales.",
            items: [
                "Bids set by keyword, placement and target ACoS",
                "Daily budgets watched, so your best sellers' ads don't stop at noon",
                "Bid adjustments for top of search and product pages",
                "Weekly ACoS, TACoS, ROAS and sales by product",
                "Organic rank and Best Seller Rank tracked for key products"
            ]
        }
    ],
    // Kept short on purpose: the owner asked for numbers first and fewer words.
    process: [
        {
            title: "Audit",
            description: "Ads, search terms, listings and competitors. Targets agreed."
        },
        {
            title: "Restructure",
            description: "Campaigns by product and match type, with negative keywords."
        },
        {
            title: "Go live",
            description: "Auto ads show what buyers type. Searches that sell get their own campaign."
        },
        {
            title: "Scale",
            description: "Bids and budgets tuned every week to your target ACoS."
        }
    ],
    expectations: [
        "Campaigns stay in your own Amazon account",
        "Weekly ACoS, TACoS, ROAS and sales report",
        "Search terms cleaned every week",
        "No lock-in contract"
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
            question: "How much does an Amazon ads agency cost in India?",
            answer: "Plans start at ₹49,999 a month. Ad spend is paid to Amazon, with 18% GST on top. Amazon suggests at least ₹500 a day for Sponsored Products."
        },
        {
            question: "What is a good ACoS on Amazon India?",
            answer: "There's no single good number, and Amazon says so too. We set a target for each product from its margin. If 40% of the price without GST is left after costs, an ACoS under 40% still makes money."
        },
        {
            question: "Can Amazon ads take a product to #1 Best Seller?",
            answer: "Ads can help, because Best Seller Rank comes from sales and recent ones count more. We can't promise #1, though one client's product has reached it. We keep the brand's name private."
        },
        {
            question: "Do I need Brand Registry for Sponsored Brands or display ads?",
            answer: "If you're a seller, yes. Vendors have their own rules. Amazon now calls Sponsored Display 'display ads', and older campaigns keep running."
        },
        {
            question: "Can we meet in Jaipur or Bengaluru?",
            answer: "Yes. We're at 105 Alokik Heights, near Ahinsa Circle, C Scheme, Jaipur, and on 27th Main Road, 2nd Sector, HSR Layout, Bengaluru. Monday to Saturday, 10am to 7pm."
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
            description: "Facebook and Instagram ads that send buyers to your Amazon listings or store."
        },
        {
            title: "Influencer Marketing",
            href: "/services/influencer-marketing",
            description: "Creators show your product on video, and good videos can run as ads."
        }
    ],
    relatedArticles: [
        {
            title: "Building Data-Driven PPC Campaigns",
            href: "/blog/building-data-driven-ppc-campaigns-the-modern-roi-framework",
            category: "Blog",
            description: "How to plan ad campaigns you can measure."
        },
        {
            title: "Conversion Funnel Mapping And Optimization",
            href: "/blog/conversion-funnel-mapping-and-optimization-to-stop-leaks",
            category: "Blog",
            description: "Find where buyers drop off and fix those steps."
        }
    ],
    closing: {
        title: "Send us your",
        accent: "Amazon link.",
        text: "We reply within 24\u00a0hours. With access to your ad account, we check it free and show which searches waste money."
    },
    seo: {
        name: "Amazon Ads Management (Amazon PPC)",
        description: "Amazon ads agency in Jaipur and Bengaluru: Sponsored Products, Sponsored Brands and display ads, weekly search term and bid work, listing fixes, and ACoS, TACoS and sales reports.",
        serviceType: "Amazon Advertising",
        breadcrumbName: "Amazon Ads"
    }
};

/** Extra content for the Amazon page's own design. */
export const AMAZON_ADS_DETAILS = {
    proof: {
        stat: "#1",
        label: "Best Seller",
        text: "One client's product reached #1 Best Seller in its Amazon category.",
        note: "We keep the brand's name private."
    },
    /**
     * What the main Amazon numbers mean, in plain words. Shown in mixed case:
     * in capitals "TACoS" reads as a food, which is also why the FAQs and
     * highlights (set in capitals) spell the terms out or avoid them.
     */
    metrics: [
        { term: "ACoS", formula: "Ad spend ÷ ad sales" },
        { term: "TACoS", formula: "Ad spend ÷ all your sales" },
        { term: "ROAS", formula: "Ad sales ÷ ad spend" },
        { term: "Conversion rate", formula: "Orders ÷ clicks" },
        { term: "Best Seller Rank", formula: "Your place in the category, by sales" }
    ],
    /** The header's one line under the heading. */
    heroLine: "We run Amazon ads from Jaipur and Bengaluru, and every week we block the search terms that take money and don't sell.",
    /** Where ad money usually goes on Amazon, and what we do about it. */
    leaks: [
        {
            problem: "Searches that get clicks and never sell",
            fix: "Amazon suggests waiting for at least 20 clicks before judging a term. If it still hasn't sold, we add it as a negative keyword."
        },
        {
            problem: "Ads on a product with weak reviews",
            fix: "Amazon suggests advertising products with 5 or more reviews and 3.5 stars or higher. We check before spending."
        },
        {
            problem: "Your best size or colour sells out",
            fix: "Sponsored Products stop showing for it, so we move the budget to what you can ship."
        },
        {
            problem: "Plenty of clicks, few orders",
            fix: "We fix the title, images and A+ content before we raise bids."
        },
        {
            problem: "Budget gone before the day ends",
            fix: "Your ads stop until midnight. We move budget to what sells, and add more before Prime Day and the Great Indian Festival."
        }
    ],
    /** The three ad types, as a table. */
    adTable: {
        columns: ["Ad type", "Where shoppers see it", "What we use it for"],
        rows: [
            ["Sponsored Products", "Search results and product pages", "Selling one product. Searches that already sell get their own bids."],
            ["Sponsored Brands", "A product collection or video in search results", "Your brand name and main category searches. Sellers need Brand Registry."],
            ["Display ads (was Sponsored Display)", "On and off Amazon", "Reaching people who looked and didn't buy, and competing for ad spots on your own product pages."]
        ]
    },
    /** The first month, a row per week. */
    firstMonth: [
        { when: "Week 1", title: "Read the account", text: "Search terms, placements, listings and stock. We set a target ACoS for each product from its margin." },
        { when: "Week 2", title: "Rebuild the campaigns", text: "One campaign per product group and match type, with negatives from day one." },
        { when: "Week 3", title: "Fix the listings", text: "Titles, images and A+ for products getting clicks but no orders." },
        { when: "Week 4", title: "First review", text: "ACoS, TACoS and sales by product against week 1, and what changes next." }
    ],
    /** A made-up weekly report for the page's "Example" panel. */
    exampleReport: [
        { label: "ACoS", value: "18.4%", trend: "down" },
        { label: "TACoS", value: "7.9%", trend: "down" },
        { label: "ROAS", value: "5.4x", trend: "up" },
        { label: "Orders", value: "412", trend: "up" }
    ],
    /** Bar heights (0-100) for the example report's weekly sales chart. */
    exampleWeeks: [34, 41, 39, 52, 58, 63, 71, 84]
};

export default page;

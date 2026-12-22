import type { ServicePageData } from "./index";

// Content for /services/meta-ads: Facebook and Instagram ads. See ./index.ts
// for how the page uses it. Targets "meta ads agency in jaipur", with the
// Facebook, Instagram and Bangalore wordings. The page shows `story`; the
// other fields feed cards, llms.txt and other code, so keep them in step.
// Platform points are from Meta's own pages, checked in December 2026: Threads
// placement, Reels safe zone, Pixel with Conversions API and the March 2026
// change to click-through attribution. The cash-on-delivery point is from a
// vendor guide (customerlabs.com).
const page: ServicePageData = {
    slug: "meta-ads",
    path: "/services/meta-ads",
    title: "Meta Ads Agency in Jaipur & Bengaluru",
    titleParts: ["Meta Ads Agency", "in Jaipur & Bengaluru"],
    cardTitle: ["Meta", "Ads"],
    titleSize: "md",
    eyebrow: "Facebook and Instagram ads",
    summary: "We're a Meta ads agency in Jaipur and Bengaluru. We make your Facebook and Instagram ads, run them and report what an order or a lead cost you.",
    cardText: "Facebook and Instagram ads. We make the Reels, run them and report what each order or lead cost.",
    highlights: [
        "Facebook and Instagram ads",
        "Reels, carousels and photo ads",
        "Pixel and Conversions API tested",
        "No lock-ins"
    ],
    image: {
        src: "/smm3.svg",
        alt: "Meta ads illustration"
    },
    ctaLabel: "Get a free Meta ads plan",
    resultsLabel: "See a sample ad test",
    story: {
        kicker: "Facebook and Instagram ads",
        lede: "We make the Reels and run them. Every week you see what you spent and what each order or lead cost.",
        visual: {
            type: "hooks",
            title: "One sofa Reel, three opening lines, ₹3,000 each",
            hooks: [
                { hook: "Sofas from ₹18,999", result: "₹250 a chat" },
                { hook: "Old sofa sagging?", result: "₹150 a chat", winner: true },
                { hook: "Free delivery this week", result: "₹200 a chat" }
            ]
        },
        numbers: [
            { value: "₹100L+", label: "in ad spend managed" },
            { value: "100+", label: "clients" },
            { value: "5+", label: "years" }
        ],
        blocks: [
            {
                type: "table",
                title: "Five ad formats, and what we watch",
                intro: "Ads now show on the Threads feed too unless you switch it off. We check what it brings before leaving it on.",
                columns: ["Ad", "Good for", "What we watch"],
                rows: [
                    ["Reels", "Showing the product in use to new people", "Views past three seconds, cost per order"],
                    ["Carousel or catalogue", "Jewellery, kurta or furniture ranges", "Which products get tapped"],
                    ["Click-to-WhatsApp", "Buyers who ask price and size first", "Chats, and how many are real buyers"],
                    ["Instant lead form", "Quotes, bookings, showroom visits", "Cost per lead, and how many pick up the phone"],
                    ["Retargeting", "People who watched, visited or added to cart", "Sales. People who just bought don't see it"]
                ]
            },
            {
                type: "problems",
                title: "Where Meta ad money leaks",
                tone: "yellow",
                items: [
                    {
                        problem: "Returned COD parcels still count as sales",
                        fix: "If your Pixel reports the sale at checkout, Meta counts it even when the parcel comes back, and has no standard event to cancel it. We compare D2C sales with delivered orders."
                    },
                    {
                        problem: "One order counted twice",
                        fix: "The Pixel and the Conversions API send the same event with a shared ID, so Meta can count it once."
                    },
                    {
                        problem: "Form leads who never pick up",
                        fix: "We add a question to the form, then check with your team which leads were real."
                    }
                ]
            },
            {
                type: "price",
                title: "What it costs",
                text: "That's where our fee starts. Ad money is separate: Meta bills your own account in rupees, and GST and TDS apply. A video shoot is quoted on its own."
            },
            { type: "faq", title: "Before you spend" },
            { type: "links", title: "Related" }
        ]
    },
    audience: [
        {
            title: "D2C and online stores",
            text: "Catalogue and retargeting ads that bring people back to what they looked at."
        },
        {
            title: "Shops and showrooms",
            text: "WhatsApp chats, calls and lead forms from people near you."
        },
        {
            title: "Launches and sales",
            text: "A short campaign built around a new product or a Diwali sale."
        }
    ],
    deliverables: [
        {
            title: "Audiences and budget",
            heading: ["Audiences", "& Budget"],
            image: "/ppc2.svg",
            text: "Who sees which ad, and how much money goes to each group.",
            items: [
                "New people picked by interest and lookalikes",
                "Retargeting for visitors, viewers and past buyers",
                "Money split between new people and people who know you",
                "Recent buyers left out"
            ]
        },
        {
            title: "Creatives",
            heading: ["Ads", "We Make"],
            image: "/smm2.svg",
            text: "Reels, carousels and photo ads.",
            items: [
                "Opening lines written for the first three seconds",
                "Reels edited for the full vertical screen",
                "Carousels and catalogue ads for product ranges",
                "New ads every month"
            ]
        },
        {
            title: "Lead and sales campaigns",
            heading: ["Leads", "& Sales"],
            image: "/smm5.svg",
            text: "The campaign is set for orders, calls or WhatsApp messages, whichever you need.",
            items: [
                "Sales campaigns using your catalogue",
                "Instant forms with a qualifying question",
                "Click-to-WhatsApp and call ads",
                "Lead quality checked with your team"
            ]
        },
        {
            title: "Tracking and reporting",
            heading: ["Tracking", "& Weekly Report"],
            image: "/ppc6.svg",
            text: "We test the Pixel before spending, so orders and leads get counted.",
            items: [
                "Meta Pixel and Conversions API set up or checked",
                "Order and lead events tested before spending more",
                "Weekly report: money spent, results, cost of each",
                "What we test next month"
            ]
        }
    ],
    process: [
        {
            title: "Check",
            description: "We go through your ad account, Pixel and past ads, and agree what a sale or lead can cost."
        },
        {
            title: "Make",
            description: "Reels, carousels and opening lines from your photos or a new shoot."
        },
        {
            title: "Test",
            description: "Each new ad gets a small, equal budget so they can be compared."
        },
        {
            title: "Grow",
            description: "Every week the ads that cost least per sale get more money."
        }
    ],
    expectations: [
        "Reels, carousels and photo ads made by us.",
        "Pixel and Conversions API tested before the budget goes up.",
        "Budgets checked every week, new ads every month.",
        "Your ad account stays in your name, with no lock-in."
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
            question: "How much do Facebook and Instagram ads cost in Jaipur or Bengaluru?",
            answer: "You set the ad budget. Our fee is separate and starts at ₹49,999 a month. What one order or lead will cost depends on your product and buyers, so we test small first."
        },
        {
            question: "What is the minimum budget for Meta ads?",
            answer: "It depends on your cost per lead or sale. If one lead costs you ₹200, then ₹200 a day buys about one lead, which is too little to learn from. We suggest a starting figure in your free plan."
        },
        {
            question: "Can we get leads without a website?",
            answer: "Yes. An instant form opens inside Facebook or Instagram with the person's details already filled in, or a click-to-WhatsApp ad starts a chat with you."
        },
        {
            question: "Why don't Meta's numbers match our sales?",
            answer: "Meta counts its own way. Since March 2026, its click-through figure for website and in-store sales counts link clicks only, and other actions show as engage-through. We check both against your real orders."
        },
        {
            question: "Do you make the Reels and ad creatives?",
            answer: "Yes. We work from your photos, or quote a shoot separately. On Reels we keep text out of roughly the top 14% and bottom 35%, as Meta advises."
        }
    ],
    relatedLinks: [
        {
            title: "Performance Marketing",
            href: "/services/performance-marketing",
            description: "Google, Meta and Amazon ads on one budget."
        },
        {
            title: "Amazon Ads",
            href: "/services/amazon-ads",
            description: "Ads inside Amazon search and product pages."
        },
        {
            title: "Social Media Marketing",
            href: "/services/social-media-marketing",
            description: "Posts, so people who saw your ad find a live page."
        },
        {
            title: "Influencer Marketing",
            href: "/services/influencer-marketing",
            description: "Creator videos you can also run as ads."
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
            title: "How To Scale Influencer Content With Paid Media",
            href: "/blog/how-to-scale-influencer-content-with-paid-media-playbook",
            category: "Paid Social",
            description: "Turn creator content into paid ads that keep working after the post."
        },
        {
            title: "Conversion Funnel Mapping And Optimization",
            href: "/blog/conversion-funnel-mapping-and-optimization-to-stop-leaks",
            category: "Conversion Paths",
            description: "Find where buyers drop off and fix that step."
        }
    ],
    closing: {
        title: "Pick one product",
        accent: "and tell us its price.",
        text: "That's enough to start. We reply within 24\u00a0hours with a free plan: who should see it, what to shoot and what to spend.",
    },
    seo: {
        name: "Meta Ads Management (Facebook and Instagram Ads)",
        description: "Meta ads agency in Jaipur and Bengaluru: Facebook and Instagram creatives, lead, sales and WhatsApp campaigns, Pixel and Conversions API tracking and weekly reports.",
        serviceType: "Social Media Advertising",
        breadcrumbName: "Meta Ads"
    }
};

export default page;

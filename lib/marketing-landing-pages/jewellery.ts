import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/jewellery. Targets "jewellery website development
// company in Jaipur" (and Bangalore), with "jewellery digital marketing agency
// in Jaipur" on the 2027 calendar. Jewellery is one of the owner's client
// industries, but no jewellery client or project is named. Hallmarking facts
// are from BIS (brief of October 2026, jeweller guidelines of July 2026),
// diamond wording from IS 19469:2025 (reported voluntary, so do not call it a
// law), festival and wedding dates from Drik Panchang (Jaipur only). Recheck
// them before editing.
const page: LandingPageData = {
    slug: "jewellery",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/jewellery`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "web-development",
    navLabel: "Jewellery businesses",
    metaTitle: "Jewellery Website Development Company in Jaipur & Bangalore",
    metaDescription:
        "Jewellery website development company in Jaipur and Bengaluru. Online stores with WhatsApp enquiry, product shoots, Instagram, Google ads and export SEO.",
    keywords: [
        "jewellery website development company in Jaipur",
        "jewellery website design in Jaipur",
        "jewellery ecommerce website development",
        "jewellery digital marketing agency in Jaipur",
        "jewellery website development company in Bangalore",
        "jewellery shop website design Bangalore",
        "digital marketing for jewellery business",
        "SEO for jewellery showrooms",
    ],
    title: "Jewellery Website Development Company in Jaipur & Bengaluru",
    titleParts: ["Jewellery Website Development Company", "in Jaipur & Bengaluru"],
    cardTitle: ["Jewellery", "Businesses"],
    titleSize: "md",
    eyebrow: "For jewellers, showrooms and exporters",
    summary:
        "We build jewellery websites and online stores in Jaipur and Bengaluru, photograph your pieces and run Google and Instagram ads. Tell us what you want more of: showroom visits, online orders or export enquiries.",
    cardText:
        "Websites, online stores, product shoots and ads for jewellers, showrooms and exporters in Jaipur and Bengaluru.",
    highlights: [
        "Catalogue sites and online stores",
        "Product photos and videos",
        "WhatsApp enquiry on every piece",
        "Google, Instagram and export SEO",
    ],
    image: {
        src: "/web6.svg",
        alt: "Jewellery website design illustration",
    },
    ctaLabel: "Get a free jewellery plan",
    resultsLabel: "See our work",
    audience: [
        {
            title: "Showrooms and retail jewellers",
            text: "You want more walk-ins, calls and WhatsApp messages from people nearby.",
        },
        {
            title: "Online jewellery brands",
            text: "You sell silver, plated, Kundan or gemstone pieces through your own store.",
        },
        {
            title: "Exporters and manufacturers",
            text: "You want buyers abroad to find your catalogue and write to you.",
        },
    ],
    deliverables: [
        {
            title: "Jewellery websites and online stores",
            heading: ["Jewellery Websites", "& Online Stores"],
            image: "/web1.svg",
            text: "Sharp photos, with metal, stone and price (or Ask price) on every piece.",
            items: [
                "Catalogue sites for showrooms and exporters",
                "Shopify or WooCommerce stores with checkout",
                "Filters by metal, stone, price and occasion",
                "WhatsApp and call buttons on every product",
            ],
        },
        {
            title: "Product shoots and videos",
            heading: ["Product Shoots", "& Videos"],
            image: "/vpd1.svg",
            text: "Close-ups of the stones and finish, and short videos of the piece being worn.",
            items: [
                "Photos for your website and catalogue",
                "Close-up videos of single pieces",
                "Videos of your karigars at work",
                "Shoots done ahead of wedding and festive months",
            ],
        },
        {
            title: "Search, Instagram and ads",
            heading: ["Search, Instagram", "& Ads"],
            image: "/smm2.svg",
            text: "Show up when someone nearby searches for a jeweller.",
            items: [
                "Google Business Profile for your showroom",
                "An Instagram posting plan",
                "Google and Meta ads before festive dates",
                "Fashion and bridal creators",
            ],
        },
        {
            title: "Export SEO",
            heading: ["Export", "SEO"],
            image: "/ppc5.svg",
            text: "Help buyers abroad find your catalogue.",
            items: [
                "English category and product pages",
                "A wholesale enquiry form",
                "Certificates shown on product pages",
                "Search Console checked country by country",
            ],
        },
    ],
    process: [
        {
            title: "Your pieces",
            description: "What you sell, who buys it, and whether you want visits, orders or export enquiries.",
        },
        {
            title: "Build",
            description: "The website or store, product pages, payments, WhatsApp and tracking.",
        },
        {
            title: "Go live",
            description: "Photos, your Google listing and the first Instagram and ad campaigns.",
        },
        {
            title: "Every month",
            description: "Ads and posts change with what brought enquiries, and you get the numbers.",
        },
    ],
    expectations: [
        "Call, WhatsApp and a form on every page.",
        "Google tracking set up, so you know which page brings enquiries.",
        "Ad accounts stay in your name. No lock-in contract.",
        "We reply within 24\u00a0hours.",
    ],
    pricing: {
        from: null,
    },
    caseStudies: {
        services: ["web"],
        title: "Other Recent Websites",
        linkLabel: "See all web projects",
    },
    faqs: [
        {
            question: "How much does a jewellery website cost in Jaipur or Bengaluru?",
            answer: "We quote after seeing your catalogue. Three things decide it: how many pieces you list, whether buyers pay online or only enquire, and whether we shoot the photos. Tell us those three and we'll reply within 24\u00a0hours.",
        },
        {
            question: "Shopify or WooCommerce for a jewellery ecommerce website?",
            answer: "We build both. WooCommerce runs on WordPress, so it suits you if your website is already there. Shopify is hosted for you, so there is less to look after. We suggest one after seeing your catalogue and asking who will run the store.",
        },
        {
            question: "Can buyers enquire on WhatsApp instead of paying online?",
            answer: "Yes. Each product gets a call button and a WhatsApp button, with the piece already named in the message. You can keep checkout for lighter pieces and show Ask price on the rest.",
        },
        {
            question: "Does Kundan, Polki or Jadau jewellery need hallmarking?",
            answer: "Kundan, Polki and Jadau articles are exempt from mandatory gold hallmarking, subject to the latest orders. Say what the piece is made of, and only mention a hallmark if it has one.",
        },
        {
            question: "What does a jewellery business get from a digital marketing agency?",
            answer: "With us: your Google Business Profile, an Instagram posting plan, product shoots, and Google and Meta ads timed around festivals and wedding dates.",
        },
    ],
    relatedLinks: [
        {
            title: "Website Development",
            href: "/services/web-development",
            description: "Online stores and catalogue sites.",
        },
        {
            title: "Video Production",
            href: "/services/video-production-ad",
            description: "Product shoots and reels.",
        },
        {
            title: "Social Media Marketing",
            href: "/services/social-media-marketing",
            description: "Instagram for new collections.",
        },
    ],
    relatedArticles: [
        {
            title: "How To Build Local Citations",
            href: "/blog/build-local-citations-structured-outreach-spreadsheet-template",
            category: "Local SEO",
            description: "List your showroom with the same details everywhere.",
        },
    ],
    closing: {
        title: "Show us your",
        accent: "catalogue.",
        text: "A few photos or your Instagram page will do. We reply within 24\u00a0hours with what we'd build first.",
    },
    seo: {
        name: "Jewellery Website Development Company in Jaipur and Bengaluru",
        description:
            "Jewellery websites, online stores, product shoots, Instagram, Google ads and export SEO for jewellers, showrooms and exporters in Jaipur and Bengaluru.",
        serviceType: "Website development and digital marketing for jewellery businesses",
        breadcrumbName: "Jewellery",
    },
    story: {
        kicker: "For jewellers, showrooms and exporters",
        lede: "We design your website and put your pieces online with sharp photos and a WhatsApp button on each one.",
        visual: {
            type: "enquiry",
            product: "Kundan choker",
            detail: "Code KC12. Gold, kundan and pearls",
            price: "Ask price",
            message: "Hi, I want the price of choker KC12.",
            reply: "Sure. Sending today's price and two close-up photos.",
        },
        numbers: [
            { value: "100+", label: "clients" },
            { value: "5+", label: "years" },
            { value: "25+", label: "people on the team" },
        ],
        blocks: [
            {
                type: "problems",
                title: "What we fix first",
                items: [
                    {
                        problem: "Photos look flat or blurred on a phone.",
                        fix: "Close-up shots, sized to stay sharp and load quickly.",
                    },
                    {
                        problem: "A buyer likes a piece and has no quick way to ask.",
                        fix: "A call button and a WhatsApp button on every product. The message already names the piece.",
                    },
                    {
                        problem: "The gold rate moves and your listed prices go stale.",
                        fix: "Show Ask price, or let prices follow a gold rate you update.",
                    },
                    {
                        problem: "Buyers abroad can't find your catalogue.",
                        fix: "English category pages and a wholesale enquiry form. We check Search Console country by country.",
                    },
                ],
            },
            {
                type: "table",
                title: "Hallmarks on your product pages",
                intro: "BIS rules, 2025 and 2026. We found none for online listings, so “What we'd do” is our advice.",
                columns: ["Item", "What BIS says", "What we'd do"],
                rows: [
                    [
                        "Gold jewellery",
                        "Hallmarking is mandatory in 392 districts. A hallmark shows the BIS mark, purity and a six-digit HUID.",
                        "Show purity and weight, and say how to check the HUID in the BIS Care app.",
                    ],
                    [
                        "Kundan, Polki and Jadau",
                        "Exempt from mandatory hallmarking, as are gold pieces under 2 grams. Exemptions can change.",
                        "Say what it is made of. No hallmark claim unless the piece has one.",
                    ],
                    [
                        "Laboratory-grown diamonds",
                        "IS 19469:2025, a voluntary standard, rejects “lab-grown”.",
                        "Write “laboratory-grown diamond” in full.",
                    ],
                ],
            },
            {
                type: "table",
                tone: "yellow",
                title: "2027 jewellery buying dates",
                intro: "Drik Panchang lists 96 wedding dates for Jaipur in 2027. We plan shoots and ads before each busy stretch.",
                columns: ["In 2027", "What falls then", "What we advertise"],
                rows: [
                    ["15 January to 14 March", "29 wedding dates", "Bridal sets and showroom visits"],
                    ["18 April to 12 July", "49 wedding dates, with Akshaya Tritiya on 9 May", "Bridal sets and gold coins"],
                    ["4 and 17 August", "Hariyali Teej and Raksha Bandhan", "Gift pieces"],
                    ["18 October", "Karwa Chauth", "Rings, bangles and gifts"],
                    ["27 and 29 October", "Dhanteras and Diwali", "Gold, silver and showroom visits"],
                    ["10 November to 14 December", "18 wedding dates", "Bridal sets"],
                ],
            },
            {
                type: "price",
                headline: "Marketing from ₹49,999 a month",
                title: "What it costs",
                text: "Websites and shoots are quoted per project. Ad money goes to Google or Meta separately.",
            },
            { type: "faq", title: "Questions jewellers ask" },
            { type: "links", title: "Related" },
        ],
    },
};

export default page;

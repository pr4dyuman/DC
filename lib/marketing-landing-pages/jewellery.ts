import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/jewellery. Targets "jewellery website development
// company in jaipur" and "jewellery digital marketing agency in jaipur".
// No jewellery client is claimed: the portfolio section shows our real
// website and online store work.
const page: LandingPageData = {
    slug: "jewellery",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/jewellery`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "web-development",
    navLabel: "Jewellery businesses",
    metaTitle: "Jewellery Website Development in Jaipur & Bengaluru",
    metaDescription:
        "Jewellery websites and marketing in Jaipur and Bengaluru: online stores, product shoots, Instagram, ads and export SEO for jewellers, showrooms and exporters.",
    keywords: [
        "jewellery website development company in Jaipur",
        "jewellery digital marketing agency in Jaipur",
        "jewellery website development company in Bengaluru",
        "jewellery website development",
        "jewellery ecommerce website",
        "digital marketing for jewellery business",
    ],
    title: "Jewellery Websites & Marketing in Jaipur and Bengaluru",
    titleParts: ["Jewellery Websites & Marketing", "in Jaipur and Bengaluru"],
    cardTitle: ["Jewellery", "Businesses"],
    titleSize: "md",
    eyebrow: "For jewellers, showrooms and exporters",
    summary:
        "Jaipur is famous for its jewellery and gemstones, and from Jaipur to Bengaluru most buyers now shortlist a jeweller online before they visit a showroom or place an order. We build jewellery websites and online stores, shoot your pieces, and run the Google search, Instagram and ads that bring showroom visits, enquiries and export orders.",
    cardText:
        "Websites, online stores, product shoots and Instagram for jewellers, showrooms and exporters in Jaipur and Bengaluru.",
    highlights: [
        "Catalogue websites and online stores",
        "Product shoots, reels and videos",
        "Google, Instagram and WhatsApp enquiries",
        "SEO that reaches buyers abroad",
    ],
    image: {
        src: "/web6.svg",
        alt: "Jewellery website design illustration",
    },
    ctaLabel: "Get a free jewellery plan",
    resultsLabel: "See websites we built",
    audience: [
        {
            title: "Showrooms and retail jewellers",
            text: "Shops that want more walk-ins, calls and WhatsApp enquiries from people searching nearby.",
        },
        {
            title: "Online jewellery brands",
            text: "Brands selling silver, gold-plated, kundan or gemstone jewellery across India through their own online store.",
        },
        {
            title: "Exporters and manufacturers",
            text: "Jewellery and gemstone businesses that want buyers abroad to find their catalogue and get in touch.",
        },
    ],
    deliverables: [
        {
            title: "Jewellery websites and online stores",
            heading: ["Jewellery Websites", "& Online Stores"],
            image: "/web1.svg",
            text: "A website that shows your pieces at their best and makes buying or enquiring easy.",
            items: [
                "Catalogue websites for showrooms and exporters",
                "Shopify or WooCommerce stores with secure checkout",
                "Collections by metal, stone, price and occasion",
                "WhatsApp and call buttons on every product",
                "Fast, mobile-friendly pages that keep photos sharp",
            ],
        },
        {
            title: "Product shoots and videos",
            heading: ["Product Shoots", "& Videos"],
            image: "/vpd1.svg",
            text: "Jewellery sells on detail, so we shoot it to show the detail.",
            items: [
                "Product shoots for your website and catalogue",
                "Reels that show sparkle, finish and fit",
                "Behind-the-scenes videos of your karigars and workshop",
                "Festive and wedding-season campaign videos",
            ],
        },
        {
            title: "Search, Instagram and ads",
            heading: ["Search, Instagram", "& Ads"],
            image: "/smm2.svg",
            text: "Reach buyers while they are choosing a jeweller.",
            items: [
                "Local SEO and Google Business Profile for your showroom",
                "An Instagram content and reels plan",
                "Google and Meta ads for festive and wedding seasons",
                "Collaborations with fashion and bridal creators",
            ],
        },
        {
            title: "Export SEO",
            heading: ["Export", "SEO"],
            image: "/ppc5.svg",
            text: "Help buyers abroad find your catalogue and contact you.",
            items: [
                "Product and category pages written for international searches",
                "Wholesale and trade enquiry pages",
                "Technical SEO for large catalogues",
                "Search Console and analytics set up from day one",
            ],
        },
    ],
    process: [
        {
            title: "Discover",
            description:
                "Learn your collections, your buyers and whether you want showroom visits, online orders or export enquiries.",
        },
        {
            title: "Build",
            description:
                "Design the website or store, write the collection and product pages, and connect payments, WhatsApp and tracking.",
        },
        {
            title: "Launch",
            description:
                "Shoot your pieces, set up your Google listing and launch the first Instagram and ads campaigns.",
        },
        {
            title: "Grow",
            description:
                "Improve rankings, content and campaigns every month, and report visits, enquiries and sales.",
        },
    ],
    expectations: [
        "Product pages that load quickly without blurring your photos.",
        "A way to enquire on every page: call, WhatsApp or form.",
        "Search and analytics tracking set up at launch.",
        "Monthly reports on visits, enquiries and sales.",
    ],
    pricing: {
        from: null,
    },
    caseStudies: {
        services: ["web"],
        title: "Online Stores And Websites",
        linkLabel: "See all web projects",
    },
    faqs: [
        {
            question: "How much does a jewellery website cost in Jaipur or Bengaluru?",
            answer: "It depends on how many products and collections you have and whether you sell online or take enquiries. We price each plan after a free consultation, and you see the full plan and price before you commit to anything.",
        },
        {
            question: "Should I use Shopify or WooCommerce for a jewellery store?",
            answer: "Shopify is quicker to launch and simple to manage. WooCommerce suits businesses that want more control or already use WordPress. We recommend one after looking at your catalogue, budget and team.",
        },
        {
            question: "Can customers enquire on WhatsApp instead of buying online?",
            answer: "Yes. Many jewellers prefer enquiries for high-value pieces, so we can add WhatsApp and call buttons to every product, with the product's name already in the message.",
        },
        {
            question: "Do you shoot product photos and videos?",
            answer: "Yes. Our video production team plans and shoots product videos and reels for your website and Instagram.",
        },
        {
            question: "Can you help us sell to buyers outside India?",
            answer: "Yes. We build export catalogues and trade enquiry pages and optimise them for the searches international buyers make.",
        },
        {
            question: "Do you work with jewellers outside Jaipur and Bengaluru?",
            answer: "Yes. Our offices are in C Scheme, Jaipur and HSR Layout, Bengaluru, and we work with jewellery businesses across India.",
        },
    ],
    relatedLinks: [
        {
            title: "Website Development",
            href: "/services/web-development",
            description: "Online stores and websites built for fast, sharp product pages.",
        },
        {
            title: "Video Production",
            href: "/services/video-production-ad",
            description: "Product shoots, reels and campaign films.",
        },
        {
            title: "Social Media Marketing",
            href: "/services/social-media-marketing",
            description: "An Instagram plan for new collections and festive seasons.",
        },
        {
            title: "Influencer Marketing",
            href: "/services/influencer-marketing",
            description: "Fashion and bridal creators who can show your pieces.",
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
            title: "Conversion Funnel Mapping And Optimization",
            href: "/blog/conversion-funnel-mapping-and-optimization-to-stop-leaks",
            category: "Conversion Paths",
            description: "Find where visitors drop off between product page and order.",
        },
        {
            title: "How To Build Local Citations",
            href: "/blog/build-local-citations-structured-outreach-spreadsheet-template",
            category: "Local SEO",
            description: "List your showroom with the same details everywhere.",
        },
    ],
    closing: {
        title: "Ready to sell more",
        accent: "jewellery online?",
        text: "Tell us about your collections and we will suggest the right website and marketing plan, free of charge.",
    },
    seo: {
        name: "Jewellery Website Development and Marketing in Jaipur and Bengaluru",
        description:
            "Jewellery websites, online stores, product shoots, Instagram, Google ads and export SEO for jewellers, showrooms and exporters in Jaipur and Bengaluru.",
        serviceType: "Website development and digital marketing for jewellery businesses",
        breadcrumbName: "Jewellery",
    },
};

export default page;

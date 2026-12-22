import {
    MARKETING_HOURS,
    MARKETING_OFFICES,
    MARKETING_PHONE,
    formatMarketingAddress,
} from "@/lib/marketing-seo";

/**
 * One page for each office (/locations/jaipur, /locations/bengaluru). Both
 * offices are real, so each page has its own address, directions and
 * structured data; nothing on them is about places we have no office in.
 * The two are written separately (intro, sectors, their order, questions) so
 * that neither reads as a copy of the other. The dated seller counts are
 * Amazon India's own press figures.
 */
export type MarketingCityPage = {
    id: (typeof MARKETING_OFFICES)[number]["id"];
    path: string;
    city: string;
    /** Where the office is, in a few words: "C Scheme", "HSR Layout". */
    area: string;
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    intro: string;
    /** What the city's businesses sell, and how we would market each. */
    sectors: Array<{ name: string; how: string; href: string; linkLabel: string }>;
    faqs: Array<{ question: string; answer: string }>;
    /** Heading over the sectors. */
    sectorsTitle: string;
    /** The closing call to action. */
    closing: { title: string; accent: string; text: string };
    /** The agency's figures, chosen for this office's visitors. */
    numbers: Array<{ value: string; label: string }>;
    /** Service slugs in the order people in this city search for them. */
    serviceOrder: string[];
    /** Real published projects to show, if any. */
    projects?: string[];
    /** A short plan for the kind of business this office mostly hears from. */
    steps?: { title: string; items: { when: string; title: string; text: string }[] };
};

function getOffice(id: MarketingCityPage["id"]) {
    const office = MARKETING_OFFICES.find((item) => item.id === id);
    if (!office) throw new Error(`No office for ${id}`);
    return office;
}

const officeAddress = (id: MarketingCityPage["id"]) => formatMarketingAddress(getOffice(id).address);

export const MARKETING_CITY_PAGES: MarketingCityPage[] = [
    {
        id: "jaipur",
        path: "/locations/jaipur",
        city: "Jaipur",
        area: "C Scheme",
        sectorsTitle: "Digital marketing for Jaipur's trades",
        closing: { title: "Visit us in", accent: "C Scheme.", text: "Or send your shop link or Google listing. We reply within 24\u00a0hours, then send a free plan." },
        numbers: [
            { value: "100+", label: "clients" },
            { value: "5+", label: "years" },
            { value: "25+", label: "people on the team" },
        ],
        // Search Console: Jaipur searches lead with influencer, local SEO, social and PPC.
        serviceOrder: ["influencer-marketing", "seo", "social-media-marketing", "performance-marketing", "meta-ads", "amazon-ads", "web-development", "video-production-ad"],
        projects: ["design-dwellers", "drifting-wood"],
        metaTitle: "Digital Marketing Agency in C Scheme, Jaipur",
        metaDescription:
            "Digital marketing agency in C Scheme, Jaipur, near Ahinsa Circle. Amazon, Google and Meta ads, SEO and social media from ₹49,999 a month.",
        keywords: [
            "digital marketing agency in C Scheme Jaipur",
            "digital marketing company in C Scheme Jaipur",
            "digital marketing agency near Ahinsa Circle Jaipur",
            "SEO company in C Scheme Jaipur",
            "social media marketing agency in C Scheme Jaipur",
            "Amazon ads for Jaipur sellers",
        ],
        intro: "We're a digital marketing agency in C Scheme, Jaipur. Show us your shop link or Google listing and we'll tell you what to fix first.",
        sectors: [
            { name: "Jewellery and gemstones", how: "Catalogue website and Instagram for Johari Bazaar or Sitapura sellers.", href: "/industries/jewellery", linkLabel: "Jewellery marketing" },
            { name: "Block print and ethnic wear", how: "Reels and creators for Sanganeri and Bagru print sellers.", href: "/industries/fashion", linkLabel: "Fashion marketing" },
            { name: "Furniture and interiors", how: "A website with sizes and finishes, plus search ads.", href: "/services/web-development", linkLabel: "Web development" },
            { name: "Home, kitchen and outdoors", how: "Amazon counted nearly 6,000 Jaipur sellers in this category (June 2025). We check listings first.", href: "/services/amazon-ads", linkLabel: "Amazon ads" },
        ],
        faqs: [
            {
                question: "Can I visit your Jaipur office?",
                answer: `Yes. We're at ${officeAddress("jaipur")}. Open ${MARKETING_HOURS.label}. Call ${MARKETING_PHONE.replace("-", "\u00a0")} first.`,
            },
            {
                question: "How much does digital marketing cost in Jaipur?",
                answer: "Plans start at ₹49,999 a month, not counting ad spend. Websites and video are quoted per project. No lock-in.",
            },
            {
                question: "Can you get my showroom on Google Maps?",
                answer: "We can set up or fix your Google Business Profile. We can't promise where you'll rank.",
            },
            {
                question: "Do you run Amazon ads for Jaipur sellers?",
                answer: "Yes. Every week we block the search terms that don't sell.",
            },
        ],
    },
    {
        id: "bengaluru",
        path: "/locations/bengaluru",
        city: "Bengaluru",
        area: "HSR Layout",
        sectorsTitle: "Who our HSR Layout office works for",
        closing: { title: "Meet us on", accent: "27th Main.", text: "Or send last month's ad spend and order count. We reply within 24\u00a0hours, then send a free plan." },
        numbers: [
            { value: "#1", label: "Best Seller on Amazon for a client" },
            { value: "₹100L+", label: "in ad spend managed" },
            { value: "10+", label: "e-commerce partners" },
        ],
        serviceOrder: ["amazon-ads", "meta-ads", "performance-marketing", "social-media-marketing", "influencer-marketing", "seo", "web-development", "video-production-ad"],
        steps: {
            title: "If you sell online: the first two weeks",
            items: [
                { when: "Day 1", title: "Your numbers", text: "Bring last month's ad spend, orders and returns. We work out what a delivered order costs you." },
                { when: "Week 1", title: "Tracking", text: "We check the Meta Pixel, Conversions API and Amazon reports before any budget changes." },
                { when: "Week 2", title: "One budget", text: "A split across Amazon, Meta and Google, with a target cost per order for each." },
            ],
        },
        metaTitle: "Digital Marketing Agency in HSR Layout, Bangalore",
        metaDescription:
            "Our digital marketing agency in HSR Layout, Bengaluru, runs Amazon, Meta and Google ads for D2C brands. Find us on 27th Main. From ₹49,999 a month.",
        keywords: [
            "digital marketing agency in HSR Layout",
            "digital marketing agency in HSR Layout Bangalore",
            "performance marketing agency in HSR Layout",
            "Google Ads and Meta ads agency HSR Layout",
            "digital marketing agency for D2C brands in HSR Layout",
            "Amazon ads for Bengaluru brands",
        ],
        intro: "At our digital marketing agency in HSR Layout, Bengaluru, we start with your cost per order. Bring last month's ad spend and order count.",
        sectors: [
            { name: "D2C brands", how: "One ad budget across Amazon, Meta and Google.", href: "/industries/d2c-ecommerce", linkLabel: "D2C marketing" },
            { name: "Skincare and beauty", how: "Creator videos and Meta ads, with claims you can back up.", href: "/industries/skincare-beauty", linkLabel: "Beauty marketing" },
            { name: "Amazon sellers", how: "Over 80,000 Karnataka sellers are on Amazon.in (Amazon, March 2026). We fix your listing, then bid on searches that sell.", href: "/services/amazon-ads", linkLabel: "Amazon ads" },
        ],
        faqs: [
            {
                question: "Can I visit your Bengaluru office?",
                answer: `Yes, ${MARKETING_HOURS.label}, at ${officeAddress("bengaluru")}. Call ${MARKETING_PHONE.replace("-", "\u00a0")} to fix a time.`,
            },
            {
                question: "We're a new D2C brand. Where do we spend first?",
                answer: "Start where you already sell. On Amazon, run Sponsored Products with at least ₹500 a day, as Amazon suggests. For your own store, test Meta ads.",
            },
            {
                question: "How much does digital marketing cost in HSR Layout?",
                answer: "From ₹49,999 a month. Ad money is extra.",
            },
            {
                question: "Do we keep our ad accounts if we stop?",
                answer: "Yes. They're in your name, and there's no lock-in.",
            },
        ],
    },
];

export function getMarketingCityPage(id: string) {
    return MARKETING_CITY_PAGES.find((page) => page.id === id);
}

export function getMarketingCityOffice(page: MarketingCityPage) {
    return getOffice(page.id);
}

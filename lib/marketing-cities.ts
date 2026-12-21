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
    faqs: Array<{ question: string; answer: string }>;
};

function getOffice(id: MarketingCityPage["id"]) {
    const office = MARKETING_OFFICES.find((item) => item.id === id);
    if (!office) throw new Error(`No office for ${id}`);
    return office;
}

function buildFaqs(city: string, id: MarketingCityPage["id"], otherCity: string, otherArea: string) {
    const office = getOffice(id);
    return [
        {
            question: `Can I visit your ${city} office?`,
            answer: `Yes. We are at ${formatMarketingAddress(office.address)}, open ${MARKETING_HOURS.label}. Call ${MARKETING_PHONE} to book a time.`,
        },
        {
            question: `Do you only work with businesses in ${city}?`,
            answer: `No. We work with businesses across India, and our other office is in ${otherArea}, ${otherCity}.`,
        },
        {
            question: `Which services can I get from the ${city} office?`,
            answer: "All of them: Amazon, Meta and Google ads, SEO, social media, influencer marketing, websites and video.",
        },
        {
            question: "How much does digital marketing cost?",
            answer: "Monthly services start from ₹49,999 a month. We price each plan after a free consultation, and you see the full plan and price before you commit to anything.",
        },
    ];
}

export const MARKETING_CITY_PAGES: MarketingCityPage[] = [
    {
        id: "jaipur",
        path: "/locations/jaipur",
        city: "Jaipur",
        area: "C Scheme",
        metaTitle: "Digital Marketing Agency in Jaipur | C Scheme Office",
        metaDescription:
            "Digital Corvids in C Scheme, Jaipur: Amazon, Meta and Google ads, SEO, social media, websites and video. Open Mon–Sat, 10am–7pm. Call +91-8003177679.",
        keywords: [
            "digital marketing agency in Jaipur",
            "digital marketing company in C Scheme Jaipur",
            "Amazon ads agency Jaipur",
            "SEO company in Jaipur",
            "social media marketing agency Jaipur",
        ],
        intro: "Ads, SEO, social media, websites and video for Jaipur businesses, from our office near Ahinsa Circle in C Scheme.",
        faqs: buildFaqs("Jaipur", "jaipur", "Bengaluru", "HSR Layout"),
    },
    {
        id: "bengaluru",
        path: "/locations/bengaluru",
        city: "Bengaluru",
        area: "HSR Layout",
        metaTitle: "Digital Marketing Agency in Bengaluru (Bangalore)",
        metaDescription:
            "Digital Corvids in HSR Layout, Bengaluru: Amazon, Meta and Google ads, SEO, social media, websites and video. Open Mon–Sat, 10am–7pm. Call +91-8003177679.",
        keywords: [
            "digital marketing agency in Bengaluru",
            "digital marketing agency in Bangalore",
            "digital marketing agency HSR Layout",
            "Amazon ads agency Bangalore",
            "SEO company in Bengaluru",
        ],
        intro: "Ads, SEO, social media, websites and video for Bengaluru businesses, from our office in Sector 2, HSR Layout.",
        faqs: buildFaqs("Bengaluru", "bengaluru", "Jaipur", "C Scheme"),
    },
];

export function getMarketingCityPage(id: string) {
    return MARKETING_CITY_PAGES.find((page) => page.id === id);
}

export function getMarketingCityOffice(page: MarketingCityPage) {
    return getOffice(page.id);
}

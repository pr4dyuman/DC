import type { Metadata } from "next";

export const MARKETING_SITE_NAME = "Digital Corvids";

export const MARKETING_DEFAULT_DESCRIPTION =
    "Digital Corvids is a digital marketing agency in Jaipur and Bengaluru for Amazon, Meta and Google ads, SEO, social media marketing, web development, video production, and influencer marketing.";

export const MARKETING_EMAIL = "flytheraven@digitalcorvids.com";
export const MARKETING_PHONE = "+91-8003177679";
export const MARKETING_PHONE_E164 = "+918003177679";
// The second number the owner listed, in December 2026.
export const MARKETING_PHONE_ALT = "+91-9460923899";
export const MARKETING_PHONE_ALT_E164 = "+919460923899";

export const MARKETING_HOURS = {
    label: "Monday to Saturday, 10am to 7pm",
    shortLabel: "Mon–Sat, 10am–7pm",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "19:00",
} as const;

export type MarketingPostalAddress = {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
};

// The two offices, as the owner gave them in December 2026. Pages name both
// cities; Jaipur comes first and is the main business address in the
// structured data, with both offices listed as locations. Directory listings
// should use exactly these lines (see doc/directory-listing-kit.md).
export const MARKETING_OFFICES: ReadonlyArray<{
    id: "jaipur" | "bengaluru";
    city: string;
    address: MarketingPostalAddress;
}> = [
    {
        id: "jaipur",
        city: "Jaipur",
        address: {
            streetAddress: "105, Alokik Heights, Near Ahinsa Circle, C Scheme",
            addressLocality: "Jaipur",
            addressRegion: "Rajasthan",
            postalCode: "302001",
            addressCountry: "IN",
        },
    },
    {
        id: "bengaluru",
        city: "Bengaluru",
        address: {
            streetAddress: "No. 1794, 36/3, 27th Main Road, Near Power Station, 2nd Sector, ITI Layout, HSR Layout",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            postalCode: "560102",
            addressCountry: "IN",
        },
    },
];
export const MARKETING_ADDRESS = MARKETING_OFFICES[0].address;

export function formatMarketingAddress(address: MarketingPostalAddress) {
    return `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`;
}

export function getMarketingDirectionsHref(address: MarketingPostalAddress) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(formatMarketingAddress(address))}`;
}

// The Google Business Profile the owner shared (share.google/FqaRpI25J9OB2lIoD
// opens this search for its Knowledge Graph id).
export const MARKETING_GOOGLE_PROFILE_URL = "https://www.google.com/search?kgmid=/g/11y7dz9y59&q=Digital+Corvids";

export const MARKETING_SOCIAL_PROFILES = [
    "https://www.facebook.com/profile.php?id=61571171168177",
    "https://www.instagram.com/digitalcorvids/",
    "https://www.linkedin.com/company/digital-corvids/",
    "https://www.linkedin.com/in/digital-corvids-681389306",
    "https://wa.me/918003177679",
    MARKETING_GOOGLE_PROFILE_URL,
];

export const MARKETING_SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://digitalcorvids.com"
).replace(/\/+$/, "");

const DEFAULT_SOCIAL_IMAGE_PATH = "/og-image";
const DEFAULT_TWITTER_IMAGE_PATH = "/og-image";

const marketingOfferCatalog = [
    {
        name: "Performance Marketing",
        url: "/services/performance-marketing",
        serviceType: "Performance Marketing",
    },
    {
        name: "Amazon Ads Management",
        url: "/services/amazon-ads",
        serviceType: "Amazon Advertising",
    },
    {
        name: "Meta Ads (Facebook and Instagram Ads)",
        url: "/services/meta-ads",
        serviceType: "Social Media Advertising",
    },
    {
        name: "SEO Services",
        url: "/services/seo",
        serviceType: "Search Engine Optimization",
    },
    {
        name: "AI SEO and GEO",
        url: "/services/ai-seo",
        serviceType: "AI Search Optimization (GEO)",
    },
    {
        name: "Social Media Marketing",
        url: "/services/social-media-marketing",
        serviceType: "Social Media Marketing",
    },
    {
        name: "Web Development",
        url: "/services/web-development",
        serviceType: "Website Design and Development",
    },
    {
        name: "Video Production and Ad Films",
        url: "/services/video-production-ad",
        serviceType: "Video Production",
    },
    {
        name: "Influencer Marketing",
        url: "/services/influencer-marketing",
        serviceType: "Influencer Marketing",
    },
];

export function marketingAbsoluteUrl(path = "/") {
    if (/^https?:\/\//i.test(path)) {
        return path;
    }

    return `${MARKETING_SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function getOptionalEnvValue(...names: string[]) {
    for (const name of names) {
        const value = process.env[name]?.trim();
        if (value) {
            return value;
        }
    }

    return undefined;
}

export function getMarketingVerificationMetadata(): Metadata["verification"] | undefined {
    const google = getOptionalEnvValue(
        "GOOGLE_SITE_VERIFICATION",
        "NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION",
    );
    const yandex = getOptionalEnvValue(
        "YANDEX_SITE_VERIFICATION",
        "NEXT_PUBLIC_YANDEX_SITE_VERIFICATION",
    );
    const bing = getOptionalEnvValue(
        "BING_SITE_VERIFICATION",
        "NEXT_PUBLIC_BING_SITE_VERIFICATION",
        "MSVALIDATE_SITE_VERIFICATION",
        "NEXT_PUBLIC_MSVALIDATE_SITE_VERIFICATION",
    );
    const pinterest = getOptionalEnvValue(
        "PINTEREST_SITE_VERIFICATION",
        "NEXT_PUBLIC_PINTEREST_SITE_VERIFICATION",
    );

    const other: Record<string, string> = {};
    if (bing) {
        other["msvalidate.01"] = bing;
    }
    if (pinterest) {
        other["p:domain_verify"] = pinterest;
    }

    if (!google && !yandex && Object.keys(other).length === 0) {
        return undefined;
    }

    return {
        google,
        yandex,
        other: Object.keys(other).length > 0 ? other : undefined,
    };
}

export function buildMarketingMetadata(input: {
    title: string;
    description?: string;
    path?: string;
    image?: string;
    keywords?: string[];
    noIndex?: boolean;
}): Metadata {
    const path = input.path || "/";
    const description = input.description || MARKETING_DEFAULT_DESCRIPTION;
    const canonicalUrl = marketingAbsoluteUrl(path);
    const imageUrl = marketingAbsoluteUrl(input.image || DEFAULT_SOCIAL_IMAGE_PATH);
    const twitterImageUrl = input.image
        ? imageUrl
        : marketingAbsoluteUrl(DEFAULT_TWITTER_IMAGE_PATH);

    return {
        metadataBase: new URL(MARKETING_SITE_URL),
        applicationName: MARKETING_SITE_NAME,
        title: input.title,
        description,
        keywords: input.keywords,
        verification: getMarketingVerificationMetadata(),
        alternates: {
            canonical: canonicalUrl,
        },
        robots: input.noIndex
            ? {
                index: false,
                follow: false,
                googleBot: {
                    index: false,
                    follow: false,
                },
            }
            : {
                index: true,
                follow: true,
                googleBot: {
                    index: true,
                    follow: true,
                    "max-image-preview": "large",
                    "max-snippet": -1,
                    "max-video-preview": -1,
                },
            },
        openGraph: {
            type: "website",
            url: canonicalUrl,
            title: input.title,
            description,
            siteName: MARKETING_SITE_NAME,
            locale: "en_IN",
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: `${MARKETING_SITE_NAME} digital marketing services`,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: input.title,
            description,
            images: [twitterImageUrl],
        },
    };
}

export function getMarketingOrganizationJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": `${MARKETING_SITE_URL}/#organization`,
        name: MARKETING_SITE_NAME,
        alternateName: "DC Digital Corvids",
        url: MARKETING_SITE_URL,
        logo: {
            "@type": "ImageObject",
            url: marketingAbsoluteUrl("/logo.png"),
            width: 512,
            height: 512,
        },
        // As listed on the About page's team section.
        founder: {
            "@type": "Person",
            name: "Nagendra Indoria",
        },
        image: marketingAbsoluteUrl(DEFAULT_SOCIAL_IMAGE_PATH),
        description: MARKETING_DEFAULT_DESCRIPTION,
        email: MARKETING_EMAIL,
        telephone: MARKETING_PHONE,
        priceRange: "$$",
        address: {
            "@type": "PostalAddress",
            ...MARKETING_ADDRESS,
        },
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: MARKETING_HOURS.dayOfWeek,
                opens: MARKETING_HOURS.opens,
                closes: MARKETING_HOURS.closes,
            },
        ],
        location: MARKETING_OFFICES.map((office) => ({
            "@type": "Place",
            name: `${MARKETING_SITE_NAME} ${office.city} office`,
            address: {
                "@type": "PostalAddress",
                ...office.address,
            },
        })),
        areaServed: [
            {
                "@type": "City",
                name: "Jaipur",
            },
            {
                "@type": "State",
                name: "Rajasthan",
            },
            {
                "@type": "City",
                name: "Bengaluru",
            },
            {
                "@type": "State",
                name: "Karnataka",
            },
            {
                "@type": "Country",
                name: "India",
            },
        ],
        contactPoint: [MARKETING_PHONE_E164, MARKETING_PHONE_ALT_E164].map((telephone) => ({
            "@type": "ContactPoint",
            contactType: "customer support",
            email: MARKETING_EMAIL,
            telephone,
            areaServed: "IN",
            availableLanguage: ["en", "hi"],
        })),
        sameAs: MARKETING_SOCIAL_PROFILES,
        knowsAbout: [
            "Digital marketing strategy",
            "Search engine optimization",
            "Generative engine optimization (GEO)",
            "Performance marketing",
            "Amazon advertising",
            "Meta (Facebook and Instagram) advertising",
            "Paid media advertising",
            "Social media marketing",
            "Website development",
            "Video advertising",
            "Influencer marketing",
            "AI-assisted content workflows",
        ],
        serviceType: [
            "Search Engine Optimization",
            "AI Search Optimization",
            "Performance Marketing",
            "Amazon Advertising",
            "Social Media Advertising",
            "Pay-Per-Click Advertising",
            "Social Media Marketing",
            "Web Development",
            "Video Production",
            "Influencer Marketing",
        ],
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Digital Corvids digital marketing services",
            itemListElement: marketingOfferCatalog.map((service) => ({
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: service.name,
                    serviceType: service.serviceType,
                    url: marketingAbsoluteUrl(service.url),
                },
            })),
        },
    };
}

export function getMarketingWebsiteJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${MARKETING_SITE_URL}/#website`,
        name: MARKETING_SITE_NAME,
        url: MARKETING_SITE_URL,
        description: MARKETING_DEFAULT_DESCRIPTION,
        inLanguage: "en-IN",
        publisher: {
            "@id": `${MARKETING_SITE_URL}/#organization`,
        },
    };
}

export function getMarketingContactPageJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "@id": `${marketingAbsoluteUrl("/contact")}#webpage`,
        name: "Contact Digital Corvids",
        url: marketingAbsoluteUrl("/contact"),
        description:
            "Contact Digital Corvids in Jaipur or Bengaluru for Amazon, Meta and Google ads, SEO, social media marketing, web development, video production, and influencer marketing support.",
        inLanguage: "en-IN",
        isPartOf: {
            "@id": `${MARKETING_SITE_URL}/#website`,
        },
        about: {
            "@id": `${MARKETING_SITE_URL}/#organization`,
        },
        mainEntity: {
            "@id": `${MARKETING_SITE_URL}/#organization`,
        },
    };
}

export function serializeMarketingJsonLd(data: unknown) {
    return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getMarketingBreadcrumbJsonLd(
    items: Array<{
        name: string;
        path: string;
    }>,
) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: marketingAbsoluteUrl(item.path),
        })),
    };
}

export function getMarketingServiceJsonLd(input: {
    name: string;
    description: string;
    path: string;
    serviceType?: string;
}) {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: input.name,
        serviceType: input.serviceType || input.name,
        description: input.description,
        url: marketingAbsoluteUrl(input.path),
        provider: {
            "@type": "ProfessionalService",
            "@id": `${MARKETING_SITE_URL}/#organization`,
            name: MARKETING_SITE_NAME,
            url: MARKETING_SITE_URL,
            email: MARKETING_EMAIL,
            telephone: MARKETING_PHONE,
            address: {
                "@type": "PostalAddress",
                ...MARKETING_ADDRESS,
            },
        },
        areaServed: [
            {
                "@type": "City",
                name: "Jaipur",
            },
            {
                "@type": "City",
                name: "Bengaluru",
            },
            {
                "@type": "Country",
                name: "India",
            },
        ],
    };
}

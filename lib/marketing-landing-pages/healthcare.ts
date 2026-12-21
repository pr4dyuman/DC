import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/healthcare. Targets "digital marketing agency for
// doctors in jaipur", "best digital marketing agency for clinics in jaipur",
// "hospital website development company in jaipur" and "seo company for
// hospitals in jaipur". Healthcare promotion is regulated (Google and Meta
// policies, and National Medical Commission rules for doctors), so the copy
// promises factual campaigns, never results or cures.
const page: LandingPageData = {
    slug: "healthcare",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/healthcare`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "seo",
    navLabel: "Doctors & clinics",
    metaTitle: "Digital Marketing for Doctors in Jaipur & Bengaluru",
    metaDescription:
        "Digital marketing for doctors and clinics in Jaipur and Bengaluru: websites, local SEO, Google Maps, reviews and appointment ads that follow healthcare rules.",
    keywords: [
        "digital marketing agency for doctors in Jaipur",
        "healthcare digital marketing agency in Jaipur",
        "best digital marketing agency for clinics in Jaipur",
        "hospital website development company in Jaipur",
        "SEO company for hospitals in Jaipur",
        "digital marketing for doctors in Bengaluru",
        "healthcare digital marketing agency in Bangalore",
    ],
    title: "Digital Marketing for Doctors & Clinics in Jaipur & Bengaluru",
    titleParts: ["Digital Marketing for Doctors & Clinics", "in Jaipur & Bengaluru"],
    cardTitle: ["Doctors, Clinics", "& Hospitals"],
    titleSize: "md",
    eyebrow: "For doctors, clinics and hospitals",
    summary:
        "Patients in Jaipur and Bengaluru search Google and Maps before they book: for a dentist nearby, a skin clinic or the right specialist. We build clinic and hospital websites, grow your Google rankings and reviews, and run factual appointment campaigns that follow healthcare advertising rules.",
    cardText:
        "Websites, local SEO, Google Maps, reviews and appointment campaigns for doctors, clinics and hospitals.",
    highlights: [
        "Clinic and hospital websites",
        "Google Maps and local SEO",
        "Reviews and reputation",
        "Factual appointment ads",
    ],
    image: {
        src: "/vpd6.svg",
        alt: "Healthcare digital marketing illustration: a heart under a magnifying glass",
    },
    ctaLabel: "Get a free clinic plan",
    resultsLabel: "See websites we built",
    audience: [
        {
            title: "Doctors and specialists",
            text: "Practitioners who want patients to find them when they search for their speciality nearby.",
        },
        {
            title: "Clinics and dental practices",
            text: "Dental, skin, eye, physiotherapy and other clinics that want more booked appointments.",
        },
        {
            title: "Hospitals and diagnostic centres",
            text: "Larger providers that need many departments and doctors presented clearly, with search to match.",
        },
    ],
    deliverables: [
        {
            title: "Clinic and hospital websites",
            heading: ["Clinic & Hospital", "Websites"],
            image: "/web5.svg",
            text: "A calm, clear website that helps patients choose you and book.",
            items: [
                "Doctor and department pages with qualifications and timings",
                "Appointment requests and WhatsApp booking",
                "Treatment pages written in plain language",
                "Fast, mobile-first pages that are easy to read",
                "Hospital websites with many departments and locations",
            ],
        },
        {
            title: "Local SEO and Google Maps",
            heading: ["Local SEO", "& Google Maps"],
            image: "/seo4.svg",
            text: "Show up when patients search for care nearby.",
            items: [
                "Google Business Profile set up and kept current for each location",
                "Speciality and “near me” search targeting",
                "The same details on healthcare directories such as Practo and Justdial",
                "Structured data for doctors, clinics and hospitals",
            ],
        },
        {
            title: "Reviews and reputation",
            heading: ["Reviews", "& Reputation"],
            image: "/smm1.svg",
            text: "Patients trust what other patients say.",
            items: [
                "A simple way to ask happy patients for a review",
                "Replies to reviews that protect patient privacy",
                "Alerts for new reviews on Google and directories",
                "Guidance on answering negative feedback",
            ],
        },
        {
            title: "Factual appointment ads",
            heading: ["Ads That Follow", "Healthcare Rules"],
            image: "/ppc4.svg",
            text: "Campaigns for appointments that stay within Google's and Meta's healthcare policies.",
            items: [
                "Google Search ads for treatments and specialities",
                "Meta ads for awareness, health camps and new clinics",
                "Landing pages built for appointment requests",
                "Tracking of calls, WhatsApp chats and bookings",
            ],
        },
    ],
    process: [
        {
            title: "Audit",
            description:
                "Review your website, Google Business Profile, reviews and the clinics patients compare you with.",
        },
        {
            title: "Fix",
            description:
                "Get the basics right: accurate profiles, a page for each treatment and doctor, and easy booking.",
        },
        {
            title: "Grow",
            description:
                "Build rankings, content and reviews month by month, and add ads where they bring appointments.",
        },
        {
            title: "Report",
            description:
                "Report calls, WhatsApp chats, appointment requests, rankings and reviews every month.",
        },
    ],
    expectations: [
        "Patient privacy respected in every review reply and report.",
        "Ad copy checked against Google's and Meta's healthcare policies.",
        "Calls, WhatsApp chats and form enquiries tracked.",
        "Monthly reports on enquiries, rankings and reviews.",
    ],
    pricing: {
        from: null,
    },
    caseStudies: {
        services: ["web"],
        title: "Websites",
        linkLabel: "See all web projects",
    },
    faqs: [
        {
            question: "How can a clinic get more patients from Google?",
            answer: "Most patients start with a Google or Maps search. A complete Google Business Profile, a fast website with a page for each treatment and a steady flow of genuine reviews do most of the work. Ads can add appointments while search rankings grow.",
        },
        {
            question: "Do your ads follow healthcare advertising rules?",
            answer: "Yes. We keep healthcare ads factual, with your services, timings and how to book, and never promise cures or results. We follow Google's and Meta's healthcare advertising policies, and because doctors are also bound by National Medical Commission rules on promotion, we plan every campaign with you within those rules.",
        },
        {
            question: "Do you build hospital websites?",
            answer: "Yes. We build hospital websites with department and doctor pages, appointment requests and location details, set up for search from launch.",
        },
        {
            question: "How long before we see more appointments?",
            answer: "Fixing your Google Business Profile and website can bring more calls within weeks. Search rankings for competitive specialities usually take several months. Ads can bring appointment requests as soon as they start.",
        },
        {
            question: "How much does digital marketing for a clinic cost?",
            answer: "It depends on your speciality, how many locations you have and which channels you need. We price each plan after a free consultation, and you see the full plan and price before you commit to anything.",
        },
        {
            question: "Do you work with clinics outside Jaipur and Bengaluru?",
            answer: "Yes. Our offices are in C Scheme, Jaipur and HSR Layout, Bengaluru, and we work with clinics and hospitals across India.",
        },
    ],
    relatedLinks: [
        {
            title: "SEO Services In Jaipur & Bengaluru",
            href: "/services/seo",
            description: "Local SEO and Google Business Profile work for each location.",
        },
        {
            title: "Google Ads & Performance Marketing",
            href: "/services/performance-marketing",
            description: "Search campaigns for treatments and specialities.",
        },
        {
            title: "Website Development",
            href: "/services/web-development",
            description: "Clinic and hospital websites built for booking.",
        },
        {
            title: "Dental Clinic Website Template",
            href: "/templates/marlowe-dental-clinic",
            description: "A ready-made clinic website you can try live, for a smaller budget.",
        },
    ],
    relatedArticles: [
        {
            title: "How To Build Local Citations",
            href: "/blog/build-local-citations-structured-outreach-spreadsheet-template",
            category: "Local SEO",
            description: "List your clinic with the same details everywhere.",
        },
        {
            title: "Best SEO Agency In Jaipur: Choose An Ethical Partner",
            href: "/blog/best-seo-agency-in-jaipur-choose-an-ethical-partner",
            category: "Local SEO",
            description: "What to check before you hire an SEO agency in Jaipur.",
        },
        {
            title: "Building Transparent, Data-Driven PPC Campaigns",
            href: "/blog/building-data-driven-ppc-campaigns-the-modern-roi-framework",
            category: "PPC",
            description: "How to measure what each campaign really brings in.",
        },
    ],
    closing: {
        title: "Ready for more",
        accent: "booked appointments?",
        text: "Tell us about your practice and we will suggest where to start, free of charge.",
    },
    seo: {
        name: "Digital Marketing for Doctors and Clinics in Jaipur and Bengaluru",
        description:
            "Websites, local SEO, Google Maps, reviews and factual appointment ads for doctors, clinics and hospitals in Jaipur and Bengaluru.",
        serviceType: "Healthcare digital marketing",
        breadcrumbName: "Healthcare",
    },
};

export default page;

import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/healthcare. Targets "digital marketing agency for
// doctors in Jaipur" (and Bangalore), and answers it honestly: under the NMC
// advertising guidelines of 6 October 2026 a doctor may not engage a third
// party to market medical services. So the page offers clinics and hospitals
// only factual websites, accurate listings and technical SEO, and never review
// drives, testimonials, before-and-after photos, "best" claims, appointment
// ads or lead fees. Check the guidelines and get legal advice before adding
// any service here.
const page: LandingPageData = {
    slug: "healthcare",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/healthcare`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "seo",
    navLabel: "Clinics & hospitals",
    metaTitle: "Clinic & Hospital Website Development in Jaipur & Bangalore",
    metaDescription:
        "Clinic and hospital website development in Jaipur and Bengaluru: factual pages, correct listings and technical SEO, within the 2026 NMC advertising rules.",
    keywords: [
        "digital marketing agency for doctors in Jaipur",
        "healthcare digital marketing agency in Jaipur",
        "clinic website development in Jaipur",
        "hospital website development company in Jaipur",
        "SEO for doctors in Jaipur",
        "digital marketing for doctors in Bangalore",
        "healthcare digital marketing agency in Bangalore",
        "NMC advertising guidelines for doctors 2026",
    ],
    title: "Websites for Clinics & Hospitals in Jaipur & Bengaluru",
    titleParts: ["Websites for Clinics & Hospitals", "in Jaipur & Bengaluru"],
    cardTitle: ["Clinics", "& Hospitals"],
    titleSize: "md",
    eyebrow: "For clinics and hospitals",
    summary:
        "Factual websites, correct Google and directory listings and technical SEO for clinics and hospitals in Jaipur and Bengaluru. No review drives, testimonials or “best” claims, because the 2026 NMC guidelines restrict them.",
    cardText: "Factual websites, correct listings and technical SEO for clinics and hospitals, under the 2026 NMC rules.",
    highlights: [
        "Factual clinic and hospital websites",
        "Correct Google and directory listings",
        "Technical SEO",
        "No review drives or “best” claims",
    ],
    image: {
        src: "/vpd6.svg",
        alt: "Healthcare website illustration: a heart under a magnifying glass",
    },
    ctaLabel: "Get a free clinic plan",
    resultsLabel: "See our work",
    audience: [
        {
            title: "Clinics",
            text: "Skin, eye, orthopaedic and other clinics that want their details right online.",
        },
        {
            title: "Hospitals",
            text: "Departments, doctors, timings and emergency numbers on one factual site.",
        },
        {
            title: "Diagnostic centres",
            text: "Tests, timings, locations and fees, listed accurately.",
        },
    ],
    deliverables: [
        {
            title: "Factual clinic and hospital websites",
            heading: ["Clinic & Hospital", "Websites"],
            image: "/web5.svg",
            text: "The facts a patient needs, easy to read on a phone.",
            items: [
                "Departments, facilities and emergency numbers",
                "Doctor directory with qualifications and registration numbers",
                "Timings, address, directions and fees",
                "Fast pages that work well on phones",
            ],
        },
        {
            title: "Accurate listings",
            heading: ["Google &", "Directory Listings"],
            image: "/seo4.svg",
            text: "The same correct details wherever patients look.",
            items: [
                "Google Business Profile for each location",
                "Existing doctor profiles checked for accuracy",
                "Matching details on healthcare directories",
                "Wrong or duplicate entries reported",
            ],
        },
        {
            title: "Technical SEO",
            heading: ["Technical", "SEO"],
            image: "/seo2.svg",
            text: "So search engines can read your pages properly.",
            items: [
                "Indexing and broken pages fixed",
                "Faster pages on mobile",
                "Clear page titles and headings",
                "Structured data for your clinic or hospital",
            ],
        },
        {
            title: "Content checks",
            heading: ["Content", "Checks"],
            image: "/web4.svg",
            text: "We read what is already published and mark what the guidelines restrict.",
            items: [
                "Superiority and cure claims marked for removal",
                "Testimonials and before-and-after photos marked",
                "Doctor names, qualifications and registration numbers shown",
                "Doubtful lines listed for your legal adviser",
            ],
        },
    ],
    process: [
        {
            title: "Read",
            description: "Your website, Google listing and directory entries, as a patient finds them.",
        },
        {
            title: "Write",
            description: "Departments, facilities, fees and doctors, stated as facts.",
        },
        {
            title: "Match",
            description: "One name, address, phone number and timings on every listing.",
        },
        {
            title: "Maintain",
            description: "Technical checks and updates to details each month.",
        },
    ],
    expectations: [
        "Doctors listed with qualifications and registration numbers.",
        "No review drives, testimonials or before-and-after photos.",
        "No lock-in contract.",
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
            question: "Can a doctor hire a digital marketing agency?",
            answer: "Not to market medical services. Clause 8.1 of the 6 October 2026 guidelines says a registered doctor may not engage a third party for that. Clinics and hospitals may publish factual information, and that is the work we take on. Confirm your own case with a legal adviser.",
        },
        {
            question: "What do the 2026 NMC advertising guidelines allow and ban?",
            answer: "Clinics and hospitals may publish facts such as name, contacts, departments, facilities, accreditation and fees. Banned: soliciting patients, testimonials for promotion, before-and-after photos, unverifiable claims, referral fees, and offers that pull patients in.",
        },
        {
            question: "Can we ask patients for Google reviews?",
            answer: "We don't run review drives. The guidelines say a doctor shall not request or share patient reviews for professional promotion on social media, and Google bans asking only happy customers. Check with your legal adviser before you ask anyone.",
        },
        {
            question: "Can a clinic run Google or Instagram ads?",
            answer: "Be careful. Clause 8.3 bars patient solicitation by hospitals and clinics, and clause 8.1 bars it for doctors. Not everyone agrees on whether factual paid ads are allowed. We don't offer appointment ads. Ask your legal adviser before you run any.",
        },
        {
            question: "Do dentists follow the same rules?",
            answer: "Dentists have their own regulator. On 14 October 2026 the National Dental Commission's ethics board warned against patient testimonials, before-and-after photos and misleading claims, citing the Dentists (Code of Ethics) Regulations, 2014.",
        },
        {
            question: "How much does a clinic website and SEO cost in Jaipur or Bengaluru?",
            answer: "The website is quoted per project: departments, doctors and branches decide its size. Listing and SEO work starts at ₹49,999 a month.",
        },
    ],
    relatedLinks: [
        {
            title: "SEO Services In Jaipur & Bengaluru",
            href: "/services/seo",
            description: "Technical SEO and Google Business Profile work.",
        },
        {
            title: "Website Development",
            href: "/services/web-development",
            description: "Clinic and hospital sites that read well on a phone.",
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
            title: "Technical SEO Vs On-Page SEO Priorities",
            href: "/blog/technical-seo-vs-on-page-key-implementation-priorities",
            category: "Technical SEO",
            description: "What counts as technical work and what counts as on-page work.",
        },
    ],
    closing: {
        title: "Check what patients",
        accent: "find about you.",
        text: "Send your clinic's website. We check it free and tell you what's wrong or missing, within 24\u00a0hours.",
    },
    seo: {
        name: "Clinic and Hospital Websites and SEO in Jaipur and Bengaluru",
        description:
            "Factual websites, accurate listings and technical SEO for clinics and hospitals in Jaipur and Bengaluru, written with the 2026 NMC advertising guidelines in mind.",
        serviceType: "Healthcare website development and SEO",
        breadcrumbName: "Healthcare",
    },
    story: {
        kicker: "For clinics and hospitals",
        lede: "New NMC rules say a doctor can't hire an agency to market medical services. We stick to factual clinic websites, correct listings and technical SEO.",
        visual: {
            type: "maps",
            name: "Your clinic",
            category: "Skin clinic in C Scheme, Jaipur",
            hours: "Open · closes 8 pm",
            actions: ["Call", "Directions"],
            searches: ["skin clinic near C Scheme", "skin clinic open now", "your clinic's name"],
        },
        numbers: [
            { value: "100+", label: "clients" },
            { value: "5+", label: "years" },
            { value: "25+", label: "people on the team" },
        ],
        blocks: [
            {
                type: "split",
                title: "What we do for clinics, and what we won't",
                intro: "National Medical Commission guidelines of 6 October 2026. We're web designers, not lawyers, so check with your adviser.",
                yes: {
                    title: "We do",
                    items: [
                        "Websites with departments, fees and a hospital's doctor directory",
                        "Google and directory listings with the right name, address and timings",
                        "Technical SEO on factual pages"
                    ]
                },
                no: {
                    title: "We don't",
                    items: [
                        "Review or testimonial drives",
                        "Before-and-after photos",
                        "“Best”, “No.1” or “painless” claims",
                        "Fees per patient or per lead",
                        "Appointment ads"
                    ]
                },
                note: "Based on clauses 3.2, 6.2, 8.1, 8.3 and 9.1 of the guidelines."
            },
            {
                type: "rewrites",
                title: "Lines we'd take off a clinic page",
                items: [
                    {
                        before: "Best skin specialist in Jaipur",
                        after: "Dermatology. Doctor's name, qualification, registration number and timings.",
                        why: "“Best doctors” is named as a banned claim.",
                    },
                    {
                        before: "Painless knee replacement, 100% success",
                        after: "Knee replacement. Orthopaedics department, OPD days and fees.",
                        why: "“Painless treatment” and “100% success” are both banned by name.",
                    },
                    {
                        before: "See what our happy patients say",
                        after: "How to reach us, visiting hours and the emergency number.",
                        why: "Clinics may advertise only facts that can be checked. A patient's praise isn't one.",
                    },
                ],
                note: "Example lines we made up. They aren't from any client.",
            },
            {
                type: "price",
                headline: "Listing and SEO work from ₹49,999 a month",
                title: "What it costs",
                text: "Websites are quoted per project. We never charge per patient or per enquiry.",
            },
            { type: "faq", title: "Questions doctors ask" },
            { type: "links", title: "Related" },
        ],
    },
};

export default page;

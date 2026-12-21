import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/hotels. Targets "seo company for hotels in jaipur"
// and "website development company for hotels in jaipur". No hotel client is
// claimed: the portfolio section shows our real website work.
const page: LandingPageData = {
    slug: "hotels",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/hotels`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "seo",
    navLabel: "Hotels & homestays",
    metaTitle: "Hotel SEO & Website Development in Jaipur and Bengaluru",
    metaDescription:
        "Hotel SEO and websites in Jaipur and Bengaluru: direct-booking websites, Google Maps, photos, reels and ads for hotels, heritage properties and homestays.",
    keywords: [
        "SEO company for hotels in Jaipur",
        "website development company for hotels in Jaipur",
        "hotel website design Jaipur",
        "hotel digital marketing Jaipur",
        "hotel SEO Bengaluru",
        "hotel website design Bangalore",
        "hotel SEO",
    ],
    title: "Hotel SEO & Websites in Jaipur and Bengaluru",
    titleParts: ["Hotel SEO & Websites", "in Jaipur and Bengaluru"],
    cardTitle: ["Hotels", "& Hospitality"],
    titleSize: "md",
    eyebrow: "For hotels, heritage stays and homestays",
    summary:
        "Jaipur welcomes tourists from across India and the world, Bengaluru welcomes business travellers all year, and most of them choose where to stay online. We build hotel websites with a booking engine for direct bookings, help your property show up on Google search and Maps, and create the photos, reels and ads that fill rooms in every season.",
    cardText:
        "Direct-booking websites, hotel SEO, Google Maps, reels and ads for hotels, heritage properties and homestays in Jaipur and Bengaluru.",
    highlights: [
        "Direct-booking websites",
        "Hotel SEO and Google Maps",
        "Photos, reels and social",
        "Ads for every season",
    ],
    image: {
        src: "/home1.svg",
        alt: "Hotel marketing illustration: a travel route to a map pin",
    },
    ctaLabel: "Get a free hotel plan",
    resultsLabel: "See websites we built",
    audience: [
        {
            title: "Heritage hotels and havelis",
            text: "Properties with a story to tell that want more guests to book with them directly.",
        },
        {
            title: "Boutique hotels and resorts",
            text: "Hotels that rely on booking sites today and want more direct bookings and repeat guests.",
        },
        {
            title: "Homestays and guest houses",
            text: "Smaller stays that need to be found on Google Maps and look as good online as larger hotels.",
        },
    ],
    deliverables: [
        {
            title: "Direct-booking websites",
            heading: ["Direct-Booking", "Websites"],
            image: "/web3.svg",
            text: "A fast website that turns lookers into booked guests.",
            items: [
                "Room, rate and amenity pages with strong photos",
                "Your booking engine built into the website",
                "WhatsApp and call buttons for quick questions",
                "Offers and packages for festivals, weddings and long weekends",
            ],
        },
        {
            title: "Hotel SEO and Google Maps",
            heading: ["Hotel SEO", "& Google Maps"],
            image: "/seo4.svg",
            text: "Be found when travellers search for a place to stay in Jaipur or Bengaluru.",
            items: [
                "Google Business Profile with photos, amenities and reviews",
                "Pages for the searches guests make, such as stays near landmarks",
                "Structured data for your hotel, rooms and reviews",
                "The same details across booking sites and directories",
            ],
        },
        {
            title: "Photos, reels and social",
            heading: ["Photos, Reels", "& Social"],
            image: "/vpd5.svg",
            text: "Show the experience, not just the room.",
            items: [
                "Shoots of rooms, food, events and the property",
                "An Instagram reels and stories plan",
                "Stays for travel creators",
                "Wedding and event showcases",
            ],
        },
        {
            title: "Ads for every season",
            heading: ["Ads For Every", "Season"],
            image: "/ppc3.svg",
            text: "Fill rooms in quiet months as well as peak season.",
            items: [
                "Google Search ads for hotel searches",
                "Meta ads for travellers planning a trip to your city",
                "Campaigns for festivals, weddings and long weekends",
                "Tracking of calls, enquiries and direct bookings",
            ],
        },
    ],
    process: [
        {
            title: "Audit",
            description:
                "Review your website, booking path, Google profile and how much you depend on booking sites.",
        },
        {
            title: "Build",
            description:
                "Build or improve the website and booking path, and bring your Google profile and listings in line.",
        },
        {
            title: "Promote",
            description:
                "Shoot the property, plan the reels and run search and social ads for the seasons that matter.",
        },
        {
            title: "Report",
            description: "Report direct bookings, enquiries, rankings and reviews every month.",
        },
    ],
    expectations: [
        "The booking path tested on phones before launch.",
        "Your Google Business Profile kept in step with the website.",
        "Direct bookings and enquiries tracked separately from booking sites.",
        "Monthly reports on bookings, enquiries and rankings.",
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
            question: "How can a hotel get more direct bookings?",
            answer: "Give guests a reason to book with you: a fast website with clear rates, a simple booking engine, a direct-booking benefit and a Google profile that links to your site. Then stay in touch with past guests by email and WhatsApp.",
        },
        {
            question: "What does hotel SEO include?",
            answer: "Your Google Business Profile, a website page for each room type and experience, content for the searches travellers make about your city, structured data, and the same details on booking sites and directories.",
        },
        {
            question: "Can you add our booking engine to the website?",
            answer: "Yes. We build your existing booking engine into the website, or help you choose one if you do not have one yet.",
        },
        {
            question: "Do you shoot hotel photos and videos?",
            answer: "Yes. Our video production team shoots rooms, food, events and the property for your website, Google profile and Instagram.",
        },
        {
            question: "How much does hotel digital marketing cost?",
            answer: "It depends on the size of the property and which channels you need. We price each plan after a free consultation, and you see the full plan and price before you commit to anything.",
        },
        {
            question: "Do you work with hotels outside Jaipur and Bengaluru?",
            answer: "Yes. Our offices are in C Scheme, Jaipur and HSR Layout, Bengaluru, and we work with hotels and homestays across India.",
        },
    ],
    relatedLinks: [
        {
            title: "SEO Services In Jaipur & Bengaluru",
            href: "/services/seo",
            description: "Local SEO and Google Business Profile work.",
        },
        {
            title: "Website Development",
            href: "/services/web-development",
            description: "Fast hotel websites with a direct-booking path.",
        },
        {
            title: "Video Production",
            href: "/services/video-production-ad",
            description: "Property shoots, reels and event films.",
        },
        {
            title: "Restaurant Website Template",
            href: "/templates/sugo-restaurant",
            description: "A ready-made website for your restaurant, café or bar.",
        },
    ],
    relatedArticles: [
        {
            title: "How To Build Local Citations",
            href: "/blog/build-local-citations-structured-outreach-spreadsheet-template",
            category: "Local SEO",
            description: "List your property with the same details everywhere.",
        },
        {
            title: "How To Measure Video Production Success",
            href: "/blog/how-to-measure-video-production-success-the-performance-framework",
            category: "Video",
            description: "Know which videos bring enquiries, not just views.",
        },
        {
            title: "How To Build A Storytelling Campaign Strategy",
            href: "/blog/how-to-build-a-storytelling-campaign-strategy-the-2026-model",
            category: "Campaigns",
            description: "Turn your property's story into a campaign guests remember.",
        },
    ],
    closing: {
        title: "Ready for more",
        accent: "direct bookings?",
        text: "Tell us about your property and we will suggest where to start, free of charge.",
    },
    seo: {
        name: "Hotel SEO and Website Development in Jaipur and Bengaluru",
        description:
            "Direct-booking websites, hotel SEO, Google Maps, photos, reels and ads for hotels, heritage properties and homestays in Jaipur and Bengaluru.",
        serviceType: "Hotel website development and SEO",
        breadcrumbName: "Hotels",
    },
};

export default page;

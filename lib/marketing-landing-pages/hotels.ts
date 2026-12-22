import { MARKETING_INDUSTRIES_PARENT_PATH } from "./shared";
import type { LandingPageData } from "./index";

// Content for /industries/hotels. Targets "SEO company for hotels in Jaipur"
// (and Bangalore), with "hotel website design" second. Hotels are not one of
// the owner's client industries, so no hotel work is claimed. The commission
// figures come from Booking.com's partner help (10% to 25%); the Google rules come from
// its help pages. The calculator's starting figures are examples.
const page: LandingPageData = {
    slug: "hotels",
    path: `${MARKETING_INDUSTRIES_PARENT_PATH}/hotels`,
    parent: { name: "Industries", path: MARKETING_INDUSTRIES_PARENT_PATH },
    contactService: "seo",
    navLabel: "Hotels & homestays",
    metaTitle: "SEO Company for Hotels in Jaipur & Bangalore | Websites",
    metaDescription:
        "SEO company for hotels in Jaipur and Bengaluru: hotel website design with a booking engine, Google free booking links, Maps listing, photos and reels.",
    keywords: [
        "SEO company for hotels in Jaipur",
        "hotel website design in Jaipur",
        "hotel website with booking engine",
        "website development company for hotels in Jaipur",
        "hotel digital marketing agency in Jaipur",
        "homestay marketing in Jaipur",
        "hotel SEO Bangalore",
        "hotel website design Bangalore",
    ],
    title: "SEO Company for Hotels in Jaipur and Bengaluru",
    titleParts: ["SEO Company for Hotels", "in Jaipur and Bengaluru"],
    cardTitle: ["Hotels", "& Hospitality"],
    titleSize: "md",
    eyebrow: "For hotels, heritage stays and homestays",
    summary:
        "Hotel SEO, direct-booking websites, Google listings, photos and ads for hotels, heritage stays and homestays in Jaipur and Bengaluru, so more guests can book with you directly.",
    cardText: "SEO, direct-booking websites, Google Maps, photos and reels for hotels and homestays in Jaipur and Bengaluru.",
    highlights: [
        "Hotel SEO and Google Maps",
        "Direct-booking websites",
        "Photos and reels",
        "Ads for festival and wedding dates",
    ],
    image: {
        src: "/home1.svg",
        alt: "Hotel marketing illustration: a travel route to a map pin",
    },
    ctaLabel: "Get a free hotel plan",
    resultsLabel: "See our work",
    audience: [
        {
            title: "Heritage hotels and havelis",
            text: "You want the courtyard and rooms shown properly, and bookings on your own site.",
        },
        {
            title: "Boutique hotels and resorts",
            text: "You rely on booking sites today and want more direct bookings.",
        },
        {
            title: "Homestays and guest houses",
            text: "You need the right pin on Google Maps and clear room photos.",
        },
    ],
    deliverables: [
        {
            title: "Direct-booking websites",
            heading: ["Direct-Booking", "Websites"],
            image: "/web3.svg",
            text: "Room pages with photos, rates and a Book button.",
            items: [
                "A page for each room type",
                "Your booking engine built into the site",
                "WhatsApp and call buttons",
                "Offers for festivals, weddings and long weekends",
            ],
        },
        {
            title: "Hotel SEO and Google Maps",
            heading: ["Hotel SEO", "& Google Maps"],
            image: "/seo4.svg",
            text: "Be found when travellers look for a place to stay.",
            items: [
                "Google Business Profile with amenities and photos",
                "Free booking links where your software supports them",
                "Pages on what is nearby and how to reach you",
                "The same details on booking sites and directories",
            ],
        },
        {
            title: "Photos, reels and social",
            heading: ["Photos, Reels", "& Social"],
            image: "/vpd5.svg",
            text: "Rooms, food, events and the property, shot properly.",
            items: [
                "Room and property shoots",
                "A plan for reels and stories",
                "Travel creators who post about their stay",
                "Wedding and event showcases",
            ],
        },
        {
            title: "Ads for busy and quiet months",
            heading: ["Ads For Busy", "& Quiet Months"],
            image: "/ppc3.svg",
            text: "Ads for off-season offers and peak dates.",
            items: [
                "Google Search ads for hotel searches",
                "Meta ads to people planning a trip to your city",
                "Campaigns for festivals and long weekends",
                "Tracking of calls, enquiries and direct bookings",
            ],
        },
    ],
    process: [
        {
            title: "Check",
            description: "Your website, booking path, Google profile and booking site listings.",
        },
        {
            title: "Build",
            description: "The website and booking path, with your Google profile and listings matched to it.",
        },
        {
            title: "Promote",
            description: "Photos, reels and ads for the dates that matter to your property.",
        },
        {
            title: "Report",
            description: "Website bookings, enquiries and search visits every month.",
        },
    ],
    expectations: [
        "Bookings and enquiries from your website tracked.",
        "A test booking on a phone before launch.",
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
            question: "What does an SEO company for hotels do?",
            answer: "We fix your Google profile, give each room type its own page, keep your details the same on booking sites and directories, and check which searches bring guests to your site.",
        },
        {
            question: "How much commission do OTAs charge hotels in India?",
            answer: "It depends on your contract. Booking.com says its commission runs from 10% to 25% by country and property type. Check the rate in your own contract.",
        },
        {
            question: "What are Google's free booking links?",
            answer: "Links in Google's hotel results that Google doesn't charge for. To get one to your own booking page, your rooms must be bookable online and a connectivity partner has to send Google your rates. Ask your booking engine if it is one.",
        },
        {
            question: "Will my website stay in sync with MakeMyTrip, Booking.com and Agoda?",
            answer: "A channel manager does that job. We add your booking engine to the site; ask its provider whether it syncs rooms and rates with the sites you use.",
        },
        {
            question: "How much does hotel website design with a booking engine cost in Jaipur or Bengaluru?",
            answer: "We quote per project after seeing your rooms and booking software. The booking engine's own fees go to its provider.",
        },
        {
            question: "Does a homestay or haveli need its own website?",
            answer: "Start with a correct Google listing and good photos. Add a website when you want guests to book with you directly, without a travel site's commission.",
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
            description: "Fast hotel websites with your booking engine built in.",
        },
        {
            title: "Video Production",
            href: "/services/video-production-ad",
            description: "Property shoots, reels and event films.",
        },
    ],
    relatedArticles: [
        {
            title: "How To Build Local Citations",
            href: "/blog/build-local-citations-structured-outreach-spreadsheet-template",
            category: "Local SEO",
            description: "List your property with the same details everywhere.",
        },
    ],
    closing: {
        title: "Show us your",
        accent: "hotel's listing.",
        text: "Your website or Google listing will do. We reply within 24\u00a0hours with what to fix first.",
    },
    seo: {
        name: "SEO Company for Hotels in Jaipur and Bengaluru",
        description:
            "Hotel SEO, direct-booking websites, Google free booking links, photos, reels and ads for hotels, heritage stays and homestays in Jaipur and Bengaluru.",
        serviceType: "Hotel SEO and website development",
        breadcrumbName: "Hotels",
    },
    story: {
        kicker: "For hotels, heritage stays and homestays",
        lede: "We're a digital marketing agency that helps guests find your hotel on Google and book on your own website.",
        visual: { type: "commission", rate: 4000, nights: 100, commission: 18, direct: 8 },
        numbers: [
            { value: "100+", label: "clients" },
            { value: "5+", label: "years" },
            { value: "25+", label: "people on the team" },
        ],
        blocks: [
            {
                type: "table",
                title: "What each booking costs",
                intro: "Put your own contract rate in the calculator above.",
                columns: ["Where a booking comes from", "Published figure or cost", "Source"],
                rows: [
                    ["Booking.com", "10% to 25%, by country, property type and location", "Booking.com partner help"],
                    ["Google free booking link", "No fee for the link", "Google hotel help pages"],
                    ["Your own website", "Payment gateway and booking engine fees, plus what you spend to bring the guest", "Your own books"],
                ],
            },
            {
                type: "problems",
                tone: "yellow",
                title: "What we fix first",

                items: [
                    {
                        problem: "Google shows the wrong pin, amenities or check-in time.",
                        fix: "We correct the profile to match your website.",
                    },
                    {
                        problem: "The only way to book from Google is through a travel site.",
                        fix: "Your booking engine goes on your site and your profile links to it. If the engine supports free booking links, we set those up too.",
                    },
                    {
                        problem: "Room pages show photos with no rates, details or directions.",
                        fix: "A page per room type with a Book button, and one on what's nearby.",
                    },
                    {
                        problem: "Your offer posts on Google get rejected.",
                        fix: "Google doesn't allow offer posts from hotels. Your offers go on your site and Instagram.",
                    },
                    {
                        problem: "Photos are dim or out of date.",
                        fix: "We shoot rooms, food, events and the property, courtyard included.",
                    },
                ],
            },
            {
                type: "month",
                title: "Getting onto Google's free booking links",
                intro: "Google shows them next to hotel ads and charges nothing for them.",
                steps: [
                    {
                        when: "Step 1",
                        title: "Claim your profile",
                        text: "Add amenities and check-in times. Google doesn't let hotels edit business hours or change their class rating directly.",
                    },
                    {
                        when: "Step 2",
                        title: "Connect your rates",
                        text: "Since 30 July 2025, Google shows rates only through a partner. Ask your booking engine if it is one.",
                    },
                    {
                        when: "Step 3",
                        title: "Point to your own site",
                        text: "Your own link should open your booking page, so rooms need to be bookable online.",
                    },
                    {
                        when: "Step 4",
                        title: "Test on a phone",
                        text: "We make a test booking and compare Google's rate with yours.",
                    },
                ],
            },
            {
                type: "price",
                headline: "SEO, listings and ads from ₹49,999 a month",
                title: "What it costs",
                text: "Websites and video are quoted per project. Ad money goes to Google or Meta separately.",
            },
            { type: "faq", title: "Questions hoteliers ask" },
            { type: "links", title: "Related" },
        ],
    },
};

export default page;

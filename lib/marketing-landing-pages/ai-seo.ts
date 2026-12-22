import type { LandingPageData } from "./index";

// Content for /services/ai-seo. Targets "ai seo company in jaipur", with
// "ai seo services", "llm seo", GEO and AEO wordings. zSEO.ai is described
// only as what it is (an AI-assisted SEO workspace); it does not track AI
// answers, so the checks of ChatGPT and other assistants are our own audit
// work. The points about Google, ChatGPT and Perplexity come from their own
// help pages, checked in December 2026. The page shows `story`; the other
// fields feed cards, llms.txt and other code.
const page: LandingPageData = {
    slug: "ai-seo",
    path: "/services/ai-seo",
    parent: { name: "Services", path: "/services" },
    contactService: "seo",
    navLabel: "AI SEO & GEO",
    metaTitle: "AI SEO Company in Jaipur & Bangalore | ChatGPT & GEO",
    metaDescription:
        "AI SEO company in Jaipur and Bengaluru. We check what ChatGPT and Google's AI say about your business, fix wrong details and write pages they can quote.",
    keywords: [
        "AI SEO company in Jaipur",
        "AI SEO services in Jaipur",
        "AI SEO agency in Jaipur",
        "LLM SEO company in Jaipur",
        "GEO services in Jaipur",
        "AEO services in Jaipur",
        "generative engine optimization services in Jaipur",
        "AI SEO company in Bangalore",
        "ChatGPT SEO services",
    ],
    title: "AI SEO Company in Jaipur & Bengaluru",
    titleParts: ["AI SEO Company", "in Jaipur & Bengaluru"],
    cardTitle: ["AI SEO", "& GEO"],
    titleSize: "md",
    eyebrow: "For ChatGPT and Google AI answers",
    summary:
        "We're an AI SEO company in Jaipur and Bengaluru. We check what ChatGPT, Gemini and Google's AI Overviews say about your business, correct the pages and listings behind wrong answers, and write pages they can quote.",
    cardText:
        "We check what ChatGPT, Gemini and Google's AI say about your business, then fix the details behind wrong answers.",
    highlights: [
        "Checks in ChatGPT, Gemini and Perplexity",
        "Index and crawler access checked",
        "Business details that agree everywhere",
        "No fake reviews or spam links",
    ],
    image: {
        src: "/seo3.svg",
        alt: "AI SEO illustration: a magnifying glass over search answers",
    },
    ctaLabel: "Get a free AI SEO plan",
    resultsLabel: "See a sample AI check",
    story: {
        kicker: "For ChatGPT and Google AI answers",
        lede: "If ChatGPT or Google's AI gets you wrong, or leaves you out, we fix the pages and listings it reads.",
        visual: {
            type: "answer",
            question: "best sheesham furniture shop near Mansarovar?",
            answer: "Three shops worth a look: Shop A, Shop B and Your shop. Your shop lists sheesham beds with prices and is open 10:30 am to 8 pm.",
            sources: ["yourshop.in/sheesham-beds", "Your shop on Google Maps", "A Jaipur furniture directory"],
        },
        numbers: [
            { value: "100+", label: "clients" },
            { value: "5+", label: "years" },
            { value: "25+", label: "people on the team" },
        ],
        blocks: [
            {
                type: "problems",
                title: "When AI gets your business wrong",
                items: [
                    {
                        problem: "It gives your old address or closing time",
                        fix: "We look for where it got that, then make your website, Google profile and directory listings agree.",
                    },
                    {
                        problem: "It names other shops and leaves you out",
                        fix: "We write pages that answer the buyer's question, with prices, sizes, the areas you serve and your own photos.",
                    },
                ],
            },
            {
                type: "worked",
                title: "Your first AI check, written down",
                intro: "Before changing anything, we ask what a buyer would ask and save each answer with its date.",
                rows: [
                    { label: "ChatGPT: “sofa shop in HSR Layout”", value: "Not named" },
                    { label: "Gemini: “custom sofas in Bengaluru”", value: "Not named" },
                    { label: "Google AI: “sofa delivery in HSR”", value: "Named" },
                    { label: "ChatGPT: “Your shop timings”", value: "Old hours" },
                    // The shop-timings row above is not a buyer question.
                    { label: "Sofa questions that named you", value: "1 of 3", strong: true },
                ],
                note: "Made-up answers. We ask the same list every month, so you see what changed.",
            },
            {
                type: "table",
                title: "Five checks we run first",
                intro: "Google AI Overviews optimisation starts with access. A tool that can't read your page can't quote it.",
                tone: "yellow",
                columns: ["We check", "Why it matters"],
                rows: [
                    ["Google can index your pages and show a snippet", "AI Overviews and AI Mode only use pages that pass both."],
                    ["Search Console includes you in AI features", "If it's set to exclude, you stay out of AI Overviews and AI Mode."],
                    ["OAI-SearchBot gets past your firewall and robots.txt", "Block it and ChatGPT's search answers won't show your site."],
                    ["PerplexityBot gets in too", "It's how Perplexity finds pages to link."],
                    ["Your Google Business Profile is right", "Google says it can help you show up in AI answers."],
                ],
            },
            {
                type: "price",
                title: "What it costs",
                text: "The questions we track and the pages we write set the final figure.",
            },
            { type: "faq", title: "Questions about AI search" },
            { type: "links", title: "Related" },
        ],
    },
    audience: [
        {
            title: "Shops and local services",
            text: "If people ask an AI tool for a shop like yours, you want to be on the list.",
        },
        {
            title: "Businesses AI describes wrongly",
            text: "Old address, old hours or a mix-up with someone else.",
        },
        {
            title: "Sites Google ranks but AI skips",
            text: "Found in search, missing from AI answers.",
        },
    ],
    deliverables: [
        {
            title: "AI answer check",
            heading: ["AI Answer", "Check"],
            image: "/smm5.svg",
            text: "What AI tools say about you and your competitors today.",
            items: [
                "Buyer questions asked in ChatGPT, Gemini, Perplexity and Google",
                "Who gets named, and which pages are quoted",
                "Wrong or missing facts about you",
                "A short list of fixes, in order",
            ],
        },
        {
            title: "Pages that answer buyers",
            heading: ["Pages That", "Answer Buyers"],
            image: "/seo2.svg",
            text: "Pages that answer real questions plainly.",
            items: [
                "Service, price and location pages",
                "Real buyer questions answered",
                "Your own photos and first-hand detail",
                "Short answers under clear headings",
            ],
        },
        {
            title: "Access and business details",
            heading: ["Access &", "Business Details"],
            image: "/web4.svg",
            text: "So search and AI tools can read your site and get your details right.",
            items: [
                "Pages indexed and allowed a snippet",
                "AI search crawlers not blocked",
                "Same name, address and phone everywhere",
                "Standard structured data for your business",
            ],
        },
        {
            title: "Mentions and reviews",
            heading: ["Mentions", "& Reviews"],
            image: "/seo5.svg",
            text: "What other sites say about you.",
            items: [
                "Listings on directories your buyers use",
                "Help asking your customers for reviews",
                "No fake reviews or paid spam links",
                "Monthly re-checks of the answers",
            ],
        },
    ],
    process: [
        {
            title: "Ask",
            description: "We put your buyers' questions to AI tools and record who gets named.",
        },
        {
            title: "Open",
            description: "We check indexing, snippets and crawler access, and correct your business details.",
        },
        {
            title: "Write",
            description: "New and better pages that answer those questions, in your words.",
        },
        {
            title: "Ask again",
            description: "The same questions every month, next to your Google rankings and enquiries.",
        },
    ],
    expectations: [
        "A dated record of every question we test.",
        "Fixes listed page by page.",
        "Search Console's AI report, once Google has enough data for your site.",
        "No fake reviews or spam links.",
    ],
    pricing: {
        from: "₹49,999 a month",
    },
    caseStudies: {
        services: ["seo"],
        title: "SEO Results",
        linkLabel: "See all SEO work",
    },
    faqs: [
        {
            question: "What is AI SEO, and how is it different from normal SEO?",
            answer: "Normal SEO is about your place in Google's links. AI SEO also checks if the AI answer names you. Google says its AI features are built on its core ranking systems.",
        },
        {
            question: "How can my business get recommended by ChatGPT?",
            answer: "Let its search crawler read your site, keep your name, address and hours the same everywhere, and publish pages that answer buyer questions. OpenAI asks you to let its search crawler in; the rest is our own practice. It says placement isn't guaranteed, so nobody can promise it.",
        },
        {
            question: "Are GEO, AEO and LLM SEO the same thing?",
            answer: "Near enough. GEO (generative engine optimisation), AEO (answer engine optimisation) and LLM SEO all name this work. Google wrote in December 2026 that there's no agreed term.",
        },
        {
            question: "Do we need llms.txt or special schema?",
            answer: "Not for Google, which says it ignores llms.txt and needs no special AI markup. Ordinary structured data is still worth having for rich results.",
        },
        {
            question: "How long does AI SEO take?",
            answer: "There's no fixed date, because each tool updates on its own schedule. Your monthly check shows which answers have changed so far.",
        },
        {
            question: "How much do AI SEO services cost in Jaipur or Bengaluru?",
            answer: "Ours start at ₹49,999 a month, and you see the full price before any work begins.",
        },
    ],
    relatedLinks: [
        {
            title: "SEO Services In Jaipur & Bengaluru",
            href: "/services/seo",
            description: "The Google rankings that Google's AI answers draw on.",
        },
        {
            title: "Web Development",
            href: "/services/web-development",
            description: "Fast pages that load and index properly.",
        },
        {
            title: "zSEO.ai",
            href: "https://zseo.ai",
            description: "Our AI-assisted SEO workspace for planning and reviewing content.",
        },
        {
            title: "Our Jaipur office",
            href: "/locations/jaipur",
            description: "C Scheme, near Ahinsa Circle.",
        },
        {
            title: "Our Bengaluru office",
            href: "/locations/bengaluru",
            description: "HSR Layout, 27th Main Road.",
        },
    ],
    relatedArticles: [
        {
            title: "Generative AI SEO And The Shift To GEO",
            href: "/blog/generative-ai-seo-optimization-benefits-shift-to-geo",
            category: "AI Search",
            description: "What generative engine optimisation changes for your website and content.",
        },
        {
            title: "How Generative AI Impacts SEO Content",
            href: "/blog/how-does-generative-ai-impact-seo-content-creation-loop-guide",
            category: "AI Content",
            description: "How AI changes the way search content is planned, written and reviewed.",
        },
    ],
    closing: {
        title: "See what AI",
        accent: "says about you.",
        text: "Send your business name and area. We reply within 24\u00a0hours with where to start, free.",
    },
    seo: {
        name: "AI SEO Services in Jaipur and Bengaluru",
        description:
            "AI SEO and GEO in Jaipur and Bengaluru: AI answer checks, index and crawler access, accurate business details and pages that ChatGPT and Google's AI can quote.",
        serviceType: "AI Search Optimization (GEO)",
        breadcrumbName: "AI SEO",
    },
};

export default page;

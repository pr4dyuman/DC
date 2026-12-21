import type { LandingPageData } from "./index";

// Content for /services/ai-seo. Targets "ai seo company in jaipur",
// "ai seo services in jaipur", "llm seo company in jaipur" and "generative
// engine optimization". zSEO.ai is described only as what it is (an
// AI-assisted SEO workspace); it does not track AI answers, so the checks of
// ChatGPT and other assistants are our own audit work.
const page: LandingPageData = {
    slug: "ai-seo",
    path: "/services/ai-seo",
    parent: { name: "Services", path: "/services" },
    contactService: "seo",
    navLabel: "AI SEO & GEO",
    metaTitle: "AI SEO Company in Jaipur & Bengaluru | GEO & LLM SEO",
    metaDescription:
        "AI SEO in Jaipur and Bengaluru: we check what ChatGPT, Gemini and Google's AI Overviews say about your business, then fix it with answer-ready pages and schema.",
    keywords: [
        "AI SEO company in Jaipur",
        "AI SEO services in Jaipur",
        "LLM SEO company in Jaipur",
        "AI SEO expert in Jaipur",
        "AI SEO company in Bengaluru",
        "AI SEO services in Bangalore",
        "generative engine optimization",
        "GEO services",
    ],
    title: "AI SEO Services in Jaipur & Bengaluru",
    titleParts: ["AI SEO Services", "in Jaipur & Bengaluru"],
    cardTitle: ["AI SEO", "& GEO"],
    titleSize: "md",
    eyebrow: "Get named in AI answers",
    summary:
        "AI SEO, also called GEO or LLM SEO, helps your business become the one that ChatGPT, Google's AI Overviews, Gemini and Perplexity mention when customers ask for a recommendation. We check what these tools say about you today, fix the facts they rely on, and build the pages and mentions that get you cited, alongside your normal Google rankings.",
    cardText:
        "Be the business AI assistants recommend. We optimise your website and your online presence for ChatGPT, Google's AI Overviews, Gemini and Perplexity.",
    highlights: [
        "Checks across ChatGPT, Gemini and Perplexity",
        "Answer-ready pages and structured data",
        "Consistent business facts across the web",
        "Built on white-hat Google SEO",
    ],
    image: {
        src: "/seo3.svg",
        alt: "AI SEO illustration: a magnifying glass over search answers",
    },
    ctaLabel: "Get a free AI SEO plan",
    resultsLabel: "See how we report SEO",
    audience: [
        {
            title: "Businesses customers ask AI about",
            text: "Clinics, restaurants, schools, shops and service firms whose customers now ask an AI assistant “who is the best … in my city?” before they call anyone.",
        },
        {
            title: "Brands AI describes wrongly",
            text: "Businesses that AI answers leave out, describe with old details or confuse with someone else.",
        },
        {
            title: "Good sites with few mentions",
            text: "Websites that rank on Google but are rarely cited in AI answers, because few other trusted sites talk about them.",
        },
    ],
    deliverables: [
        {
            title: "AI visibility audit",
            heading: ["AI Visibility", "Audit"],
            image: "/smm5.svg",
            text: "See what AI assistants say about you and your competitors today.",
            items: [
                "The questions your customers ask, tested in ChatGPT, Gemini, Perplexity and Google's AI Overviews",
                "Which businesses get named, and the sources they are quoted from",
                "Wrong, missing or outdated facts about your business",
                "A prioritised list of fixes",
            ],
        },
        {
            title: "Answer-ready content",
            heading: ["Answer-Ready", "Content"],
            image: "/ai-blogger.svg",
            text: "Pages that answer real questions clearly, so AI tools can quote them.",
            items: [
                "Clear pages for each service, location and price question",
                "Question-and-answer sections written from what customers really ask",
                "Guides and comparisons that show your own expertise",
                "Headings and short summaries that make each answer easy to quote",
            ],
        },
        {
            title: "Structured data and brand signals",
            heading: ["Structured Data", "& Brand Signals"],
            image: "/web4.svg",
            text: "Help search engines and AI models understand exactly who you are.",
            items: [
                "Organization, LocalBusiness, Service and FAQ structured data",
                "The same name, address and phone number everywhere",
                "Google Business Profile, directories and social profiles that agree",
                "Author and company details that show real experience",
            ],
        },
        {
            title: "Mentions and citations",
            heading: ["Mentions", "& Citations"],
            image: "/seo5.svg",
            text: "AI answers lean on what other trusted sites say about you.",
            items: [
                "Listings on the directories and review sites AI tools quote",
                "Genuine reviews from your customers",
                "Expert comments and articles in relevant publications",
                "Monthly re-checks of how the answers change",
            ],
        },
    ],
    process: [
        {
            title: "Check",
            description:
                "Test the questions your customers ask in AI assistants and on Google, and record which businesses are named today.",
        },
        {
            title: "Fix",
            description:
                "Correct your business facts, structured data and listings so every source says the same thing about you.",
        },
        {
            title: "Build",
            description:
                "Publish answer-ready pages and earn the mentions and reviews that AI tools rely on when they recommend a business.",
        },
        {
            title: "Re-check",
            description:
                "Run the same questions every month and report what changed, next to your Google rankings and enquiries.",
        },
    ],
    expectations: [
        "A record of the AI answers we test, before and after our work.",
        "Fixes documented page by page.",
        "Normal Google SEO best practice, so nothing is done only for AI tools.",
        "White-hat methods only, with no fake reviews.",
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
            question: "What is AI SEO?",
            answer: "AI SEO means optimising your business so that AI assistants such as ChatGPT, Google's AI Overviews, Gemini and Perplexity mention and recommend it. It builds on normal SEO: clear pages, accurate business details and mentions on sites people trust.",
        },
        {
            question: "What do GEO and LLM SEO mean?",
            answer: "They are other names for the same work. GEO stands for generative engine optimization, and LLM SEO refers to the large language models behind AI assistants. All three aim to get your business cited in answers that AI tools write.",
        },
        {
            question: "How is AI SEO different from normal SEO?",
            answer: "Normal SEO aims for a high place in Google's list of links. AI SEO aims to be named inside the answer itself. The foundations are the same, so we do both together; AI SEO adds testing what AI tools say, answer-ready content and more work on mentions from other sites.",
        },
        {
            question: "Can you guarantee that ChatGPT will recommend my business?",
            answer: "No one honestly can, because AI tools choose their answers themselves and change often. We fix the facts they rely on, build the content and mentions that make your business a likely answer, and show you before-and-after results for the questions we test.",
        },
        {
            question: "How long does AI SEO take?",
            answer: "Correcting wrong business details can show up within a few weeks. Being cited more often usually takes a few months of content, reviews and mentions, much like normal SEO.",
        },
        {
            question: "How much do AI SEO services cost?",
            answer: "Plans start from ₹49,999 a month. The final price depends on how many questions and competitors we track and how much content your website needs. We price each plan after a free consultation, and you see the full plan and price before you commit to anything.",
        },
        {
            question: "Do you offer AI SEO outside Jaipur and Bengaluru?",
            answer: "Yes. Our offices are in C Scheme, Jaipur and HSR Layout, Bengaluru, and we work with businesses across India.",
        },
    ],
    relatedLinks: [
        {
            title: "SEO Services In Jaipur & Bengaluru",
            href: "/services/seo",
            description: "The Google rankings that AI answers build on.",
        },
        {
            title: "Web Development",
            href: "/services/web-development",
            description: "Fast, well-structured pages that AI tools can read.",
        },
        {
            title: "zSEO.ai",
            href: "https://zseo.ai",
            description: "Our AI-assisted SEO workspace for planning and reviewing content.",
        },
    ],
    relatedArticles: [
        {
            title: "Generative AI SEO And The Shift To GEO",
            href: "/blog/generative-ai-seo-optimization-benefits-shift-to-geo",
            category: "AI Search",
            description: "What generative engine optimization changes for your website and content.",
        },
        {
            title: "How Generative AI Impacts SEO Content",
            href: "/blog/how-does-generative-ai-impact-seo-content-creation-loop-guide",
            category: "AI Content",
            description: "How AI changes the way search content is planned, written and reviewed.",
        },
        {
            title: "Is AI-Generated Content Good For SEO?",
            href: "/blog/is-ai-generated-content-good-for-seo-the-strategic-playbook",
            category: "Content Quality",
            description: "The risks of AI content and how to keep a human-led workflow.",
        },
    ],
    closing: {
        title: "Ready to be the answer",
        accent: "AI tools give?",
        text: "Tell us about your business and we will suggest where AI SEO can help first, free of charge.",
    },
    seo: {
        name: "AI SEO Services in Jaipur and Bengaluru",
        description:
            "AI SEO and generative engine optimization (GEO) in Jaipur and Bengaluru: AI visibility audits, answer-ready content, structured data and citations so ChatGPT, Google's AI Overviews and Perplexity mention your business.",
        serviceType: "AI Search Optimization (GEO)",
        breadcrumbName: "AI SEO",
    },
};

export default page;

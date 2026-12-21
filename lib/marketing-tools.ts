/**
 * Free tools on the site. Each has its own page; the footer, sitemap,
 * llms.txt and the related service page link to them from this list.
 */
export const ACOS_CALCULATOR = {
    path: "/services/amazon-ads/acos-calculator",
    name: "Amazon ACoS Calculator",
    navLabel: "ACoS calculator",
    metaTitle: "Amazon ACoS Calculator: Break-Even ACoS, ROAS & TACoS",
    metaDescription:
        "Free Amazon ACoS calculator: enter your price, costs and ad numbers to see break-even and target ACoS, ROAS and TACoS, and whether your ads make money.",
    summary: "Break-even and target ACoS, ROAS and TACoS from your price, costs and ad numbers.",
    faqs: [
        {
            question: "What is ACoS on Amazon?",
            answer: "Advertising cost of sales: ad spend divided by the sales those ads brought in. ₹20,000 of ads that brought ₹1,00,000 of sales is a 20% ACoS.",
        },
        {
            question: "How do I find my break-even ACoS?",
            answer: "It equals your profit margin before ads: (price − cost per unit) ÷ price. With a ₹999 price and ₹550 of costs, the margin is about 45%, so ads break even at about 45% ACoS.",
        },
        {
            question: "What is a good ACoS?",
            answer: "One under your target ACoS: your margin minus the profit you want to keep. New launches often run above it for a few weeks to build sales history; established products should sit under it.",
        },
        {
            question: "What is the difference between ACoS, ROAS and TACoS?",
            answer: "ROAS is ACoS turned around (ad sales ÷ ad spend), so a 20% ACoS is a 5x ROAS. TACoS divides ad spend by all sales, ads and organic: when it falls while sales grow, the ads are lifting organic sales too.",
        },
        {
            question: "Is what I type saved?",
            answer: "No. The calculator runs in your browser and nothing you type is sent to us.",
        },
    ],
} as const;

export const MARKETING_TOOLS = [ACOS_CALCULATOR] as const;

/**
 * Free tools on the site. Each has its own page; the footer, sitemap,
 * llms.txt and the related service page link to them from this list.
 */
export const ACOS_CALCULATOR = {
    path: "/services/amazon-ads/acos-calculator",
    name: "Amazon ACoS Calculator for India",
    navLabel: "ACoS calculator",
    metaTitle: "Amazon ACoS Calculator India | Jaipur & Bangalore",
    metaDescription:
        "Free Amazon ACoS calculator for India with a GST field. Get break-even and target ACoS, ROAS and TACoS. By Digital Corvids, Jaipur and Bengaluru.",
    summary: "Break-even and target ACoS, ROAS and TACoS from your price and costs, with a GST field.",
    /** The line under the heading. */
    intro: "A free ACoS calculator for Amazon.in sellers, with a GST field. Nothing you type is sent to us.",
    /** A worked example, line by line. */
    working: [
        "Amazon's ad sales exclude tax, so take GST off your price first.",
        "With 18% GST inside, ₹999 ÷ 1.18 = ₹847.",
        "₹847 − ₹550 cost = ₹297 left before ads.",
        "₹297 ÷ ₹847 = 35% break-even ACoS. With no GST it's 45%.",
        "Keep 10% as profit and the target ACoS is 25%.",
    ],
    closing: { title: "Bring your ACoS", accent: "under break-even.", text: "Send your store link. With access to your ad account, we check your Amazon ads free. We reply within 24\u00a0hours." },
    faqs: [
        {
            question: "How do I calculate ACoS on Amazon?",
            answer: "Ad spend ÷ sales from those ads × 100. ₹20,000 spent for ₹1,00,000 of sales is 20%. If you can't claim back the 18% GST on ads, count it in your spend.",
        },
        {
            question: "How do I find my break-even ACoS?",
            answer: "It's your margin before ads: (price without GST − cost) ÷ price without GST. Above it, each ad sale loses money.",
        },
        {
            question: "Should I calculate ACoS with GST or without?",
            answer: "Without. Amazon leaves included tax out of ad sales. Its help page uses VAT as the example. To be sure GST is left out too, compare one campaign's ad sales with your orders.",
        },
        {
            question: "What goes into cost per unit on Amazon.in?",
            answer: "Product, packing, shipping and Amazon's fees, less GST you claim back. Since 16 March 2026 there's no referral fee under ₹1,000 in 1,800+ categories. Closing and shipping fees still apply.",
        },
        {
            question: "What is a good ACoS on Amazon India?",
            answer: "One at or under your target. Amazon says there's no single good number. New products can run higher for a few weeks.",
        },
        {
            question: "How do I lower my ACoS?",
            answer: "Judge a search after at least 20 clicks, as Amazon suggests; if it hasn't sold, add it as a negative keyword. Then fix listings that get clicks but few orders.",
        },
        {
            question: "What is the difference between ACoS, ROAS and total ACoS?",
            answer: "ROAS is ACoS flipped: 20% ACoS is 5x ROAS. Total ACoS (TACoS) is ad spend ÷ all sales. If it falls while ACoS holds, more of your sales are coming without ads.",
        },
    ],
} as const;

export const MARKETING_TOOLS = [ACOS_CALCULATOR] as const;

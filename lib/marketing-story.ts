/**
 * A page's own story: a hero picture made for its topic, the agency's numbers
 * written as a sentence, and sections in whatever order suits the topic.
 * ServicePage renders `story` instead of the shared layout when a page has
 * one (components/marketing/story/StoryPage.jsx), so pages do not all look
 * the same.
 *
 * Honesty rules, checked by tests/marketing-story.test.ts:
 * - `numbers` use only the owner's figures (lib/marketing-stats.ts);
 * - every made-up visual or worked example is shown with an "Example" label;
 * - no client, result or testimonial is invented.
 */

/** The hero picture, chosen per page. */
export type StoryVisual =
    /** What an ads report says, and what is left after refused and returned orders. */
    | { type: "roas"; title: string; spend: number; attributed: number; losses: { label: string; amount: number }[] }
    /** Ad lines we would rewrite before they run. */
    | { type: "claims"; title: string; lines: { before: string; after: string }[] }
    /** A year of festive dates with what to prepare when. */
    | { type: "season"; title: string; months: { month: string; events: string[]; busy?: boolean }[] }
    /** A product card with a price-on-request enquiry. */
    | { type: "enquiry"; product: string; detail: string; price: string; message: string; reply: string }
    /** A business's Google listing and the searches that find it. */
    | { type: "maps"; name: string; category: string; hours: string; actions: string[]; searches: string[] }
    /** Interactive: what a hotel keeps on a booking through a travel site vs its own website. */
    | { type: "commission"; rate: number; nights: number; commission: number; direct: number }
    /** Three ad hooks in a test, one of them winning. */
    | { type: "hooks"; title: string; hooks: { hook: string; result: string; winner?: boolean }[] }
    /** How one budget moves between channels. */
    | { type: "budget"; title: string; total: number; channels: { name: string; before: number; after: number; note: string }[] }
    /** An AI assistant's answer that names the business and cites its pages. */
    | { type: "answer"; question: string; answer: string; sources: string[] };

/** Any section can sit on a yellow background to break the page's rhythm. */
type BlockTone = { tone?: "yellow" };

export type StoryBlock = BlockTone & (
    /** What usually goes wrong, and what we do about it. */
    | { type: "problems"; title: string; intro?: string; items: { problem: string; fix: string }[] }
    /** The first weeks, one row each. */
    | { type: "month"; title: string; intro?: string; steps: { when: string; title: string; text: string }[] }
    /** A real table: column headings, then rows of the same length. */
    | { type: "table"; title: string; intro?: string; columns: string[]; rows: string[][]; /** Short cells: stays a table on phones. */ compact?: boolean }
    /** What we do beside what we will not do. */
    | { type: "split"; title: string; intro?: string; yes: { title: string; items: string[] }; no: { title: string; items: string[] }; note?: string }
    /** A few figures that matter, very large, with their source. */
    | { type: "figures"; title: string; intro?: string; items: { value: string; label: string }[]; note: string }
    /** Lines we change before an ad runs, with why. */
    | { type: "rewrites"; title: string; intro?: string; items: { before: string; after: string; why: string }[]; note?: string }
    /** A worked example with made-up figures, labelled as one. */
    | { type: "worked"; title: string; intro?: string; rows: { label: string; value: string; strong?: boolean }[]; note: string }
    /** Published portfolio projects, by slug. */
    | { type: "work"; title: string; intro?: string; projects: string[] }
    /** `headline` replaces the big "From …" or "Custom quote" line. */
    | { type: "price"; title: string; text: string; headline?: string }
    | { type: "faq"; title: string }
    | { type: "links"; title: string }
);

export type Story = {
    /** One short line above the heading. */
    kicker: string;
    /** Two short sentences under the heading. */
    lede: string;
    visual: StoryVisual;
    /** The agency's figures, read as a sentence: "₹100L+ in ad spend managed". */
    numbers: { value: string; label: string }[];
    /** Sections in the order this page needs them. */
    blocks: StoryBlock[];
};

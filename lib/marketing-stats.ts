/**
 * The agency's headline numbers, as the owner gave them (December 2026).
 * The homepage, About page and Amazon ads page all read them from here, so
 * a change shows everywhere at once. Only real figures belong here.
 */
export type MarketingStat = {
    label: string;
    end: number;
    prefix?: string;
    suffix?: string;
};

export const MARKETING_STATS = {
    happyClients: { label: "Happy clients", end: 100, suffix: "+" },
    adSpend: { label: "Ad spend managed", end: 100, prefix: "₹", suffix: "L+" },
    years: { label: "Years of experience", end: 5, suffix: "+" },
    ecomPartners: { label: "E-com partners", end: 10, suffix: "+" },
    team: { label: "Team members", end: 25, suffix: "+" },
} as const satisfies Record<string, MarketingStat>;

/** "₹100L+", "100+": a stat as one string. */
export function formatMarketingStat(stat: MarketingStat) {
    return `${stat.prefix ?? ""}${stat.end}${stat.suffix ?? ""}`;
}

/** The industries the owner's clients come from (December 2026). */
export const MARKETING_CLIENT_INDUSTRIES = [
    "Food",
    "Fashion",
    "Jewellery",
    "Furniture",
    "Interiors",
    "Photography",
    "D2C",
    "FMCG",
    "Skincare",
] as const;

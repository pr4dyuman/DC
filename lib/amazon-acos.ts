/**
 * The maths behind the free Amazon ACoS calculator
 * (/services/amazon-ads/acos-calculator). Plain functions, so the page and
 * the tests share them.
 *
 *   price without GST  = price / (1 + GST rate), when a rate is given
 *   margin before ads  = (price without GST - cost per unit) / price without GST
 *   break-even ACoS    = margin before ads (above it, ad sales lose money)
 *   target ACoS        = margin before ads - the profit share you want to keep
 *   ACoS               = ad spend / ad sales
 *   ROAS               = ad sales / ad spend (= 1 / ACoS)
 *   TACoS              = ad spend / total sales (ad and organic)
 *
 * GST: Amazon Ads says included tax is left out of attributed sales
 * (advertising.amazon.in/help/GX7KDKHMWQYMJ385), so margin is worked on the
 * price without GST to compare like with like.
 */

export type AcosInput = {
    /** Selling price per unit, in rupees. */
    price: number;
    /** Cost per unit: product, Amazon fees, shipping and packing, in rupees. */
    unitCost: number;
    /** GST rate already inside the price, in percent. Optional. */
    gstPercent?: number;
    /** Share of the price to keep as profit after ads, in percent (e.g. 10). */
    targetProfitPercent: number;
    /** Ad spend for the period, in rupees. Optional. */
    adSpend?: number;
    /** Sales from ads for the same period, in rupees. Optional. */
    adSales?: number;
    /** All sales for the same period, ads and organic, in rupees. Optional. */
    totalSales?: number;
};

export type AcosVerdict = "no-margin" | "profitable" | "on-target" | "losing" | "unknown";

export type AcosResult = {
    /** The price with any GST taken out. */
    netPrice: number;
    /** Percent of the price left after costs, before ads. Null without a price. */
    marginPercent: number | null;
    /** The ACoS at which ad sales stop making money (= margin). */
    breakEvenAcos: number | null;
    /** The ACoS that still leaves the profit share you asked for. */
    targetAcos: number | null;
    /** ROAS needed to break even (= 100 / break-even ACoS). */
    breakEvenRoas: number | null;
    /** ROAS needed to hit the target ACoS. */
    targetRoas: number | null;
    /** Your ACoS now, from ad spend and ad sales. */
    acos: number | null;
    /** Your ROAS now. */
    roas: number | null;
    /** Your TACoS now, from ad spend and total sales. */
    tacos: number | null;
    /** Rupees left from ad sales after product costs and ad spend. */
    adProfit: number | null;
    verdict: AcosVerdict;
};

const isPositive = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value) && value > 0;
const isNonNegative = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value) && value >= 0;

/** Rounds to one decimal place, avoiding -0. */
export function round1(value: number) {
    const rounded = Math.round(value * 10) / 10;
    return Object.is(rounded, -0) ? 0 : rounded;
}

export function calculateAcos(input: AcosInput): AcosResult {
    const { price, unitCost, gstPercent, targetProfitPercent, adSpend, adSales, totalSales } = input;
    const netPrice = isPositive(gstPercent) ? price / (1 + gstPercent / 100) : price;

    let marginPercent: number | null = null;
    if (isPositive(netPrice) && isNonNegative(unitCost)) {
        marginPercent = ((netPrice - unitCost) / netPrice) * 100;
    }

    const breakEvenAcos = marginPercent === null ? null : Math.max(0, marginPercent);
    const keep = isNonNegative(targetProfitPercent) ? targetProfitPercent : 0;
    const targetAcos = breakEvenAcos === null ? null : Math.max(0, breakEvenAcos - keep);
    // ROAS is worked from the ACoS as shown (one decimal), so the two agree:
    // a 25% target reads as 4x, not 3.99x.
    const roasFor = (percent: number | null) => (percent !== null && round1(percent) > 0 ? 100 / round1(percent) : null);
    const breakEvenRoas = roasFor(breakEvenAcos);
    const targetRoas = roasFor(targetAcos);

    const acos = isNonNegative(adSpend) && isPositive(adSales) ? (adSpend / adSales) * 100 : null;
    const roas = isPositive(adSpend) && isNonNegative(adSales) ? adSales / adSpend : null;
    const tacos = isNonNegative(adSpend) && isPositive(totalSales) ? (adSpend / totalSales) * 100 : null;
    const adProfit =
        marginPercent !== null && isNonNegative(adSpend) && isNonNegative(adSales)
            ? adSales * (marginPercent / 100) - adSpend
            : null;

    let verdict: AcosVerdict = "unknown";
    if (breakEvenAcos !== null && breakEvenAcos <= 0) {
        verdict = "no-margin";
    } else if (acos !== null && breakEvenAcos !== null && targetAcos !== null) {
        if (acos > breakEvenAcos) verdict = "losing";
        else if (acos > targetAcos) verdict = "profitable";
        else verdict = "on-target";
    }

    return { netPrice, marginPercent, breakEvenAcos, targetAcos, breakEvenRoas, targetRoas, acos, roas, tacos, adProfit, verdict };
}

/** Reads a form field: "1,299" or " 1299 " → 1299; blank or bad → undefined. */
export function parseAmount(value: string): number | undefined {
    const cleaned = value.replace(/[₹,\s]/g, "");
    if (!cleaned) return undefined;
    const number = Number(cleaned);
    return Number.isFinite(number) && number >= 0 ? number : undefined;
}

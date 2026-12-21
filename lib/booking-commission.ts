/**
 * What a hotel keeps from the same room nights booked through a travel site
 * (paying its commission) or on its own website (paying the payment gateway
 * and whatever it spends to bring the guest). Used by the calculator on the
 * hotels page.
 */
export function calculateBookingKeep(input: {
    rate: number;
    nights: number;
    commissionPercent: number;
    directCostPercent: number;
}) {
    const revenue = Math.max(0, input.rate) * Math.max(0, input.nights);
    const keep = (percent: number) => revenue * (1 - Math.min(100, Math.max(0, percent)) / 100);
    const viaSite = keep(input.commissionPercent);
    const direct = keep(input.directCostPercent);
    return { revenue, viaSite, direct, difference: direct - viaSite };
}

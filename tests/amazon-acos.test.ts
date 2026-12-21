import test from "node:test";
import assert from "node:assert/strict";

import { calculateAcos, parseAmount, round1 } from "../lib/amazon-acos";

test("break-even ACoS is the margin before ads, and the target keeps the profit share", () => {
    const result = calculateAcos({ price: 1000, unitCost: 600, targetProfitPercent: 10 });
    assert.equal(result.marginPercent, 40);
    assert.equal(result.breakEvenAcos, 40);
    assert.equal(result.targetAcos, 30);
    assert.equal(result.breakEvenRoas, 2.5);
    assert.equal(round1(result.targetRoas ?? 0), 3.3);
    assert.equal(result.acos, null);
    assert.equal(result.verdict, "unknown");
});

test("ACoS, ROAS, TACoS and ad profit from the ad numbers", () => {
    const result = calculateAcos({
        price: 1000,
        unitCost: 600,
        targetProfitPercent: 10,
        adSpend: 20000,
        adSales: 100000,
        totalSales: 250000,
    });
    assert.equal(result.acos, 20);
    assert.equal(result.roas, 5);
    assert.equal(result.tacos, 8);
    // 40% of ₹1,00,000 is ₹40,000 before ads; ₹20,000 went on ads.
    assert.equal(result.adProfit, 20000);
    assert.equal(result.verdict, "on-target");
});

test("the verdict compares ACoS with the target and break-even", () => {
    const base = { price: 1000, unitCost: 600, targetProfitPercent: 10, adSales: 100000 };
    assert.equal(calculateAcos({ ...base, adSpend: 30000 }).verdict, "on-target");
    assert.equal(calculateAcos({ ...base, adSpend: 35000 }).verdict, "profitable");
    assert.equal(calculateAcos({ ...base, adSpend: 45000 }).verdict, "losing");
    assert.equal(calculateAcos({ ...base, unitCost: 1000, adSpend: 1000 }).verdict, "no-margin");
    assert.equal(calculateAcos({ ...base, unitCost: 1200, adSpend: 1000 }).breakEvenAcos, 0);
});

test("missing or zero numbers never divide by zero", () => {
    const empty = calculateAcos({ price: 0, unitCost: 0, targetProfitPercent: 10 });
    assert.equal(empty.marginPercent, null);
    assert.equal(empty.breakEvenRoas, null);
    const noSales = calculateAcos({ price: 500, unitCost: 200, targetProfitPercent: 0, adSpend: 1000, adSales: 0 });
    assert.equal(noSales.acos, null);
    assert.equal(noSales.roas, 0);
    assert.equal(noSales.adProfit, -1000);
    const noSpend = calculateAcos({ price: 500, unitCost: 200, targetProfitPercent: 0, adSpend: 0, adSales: 1000 });
    assert.equal(noSpend.acos, 0);
    assert.equal(noSpend.roas, null);
    // Keeping more than the margin leaves no room for ads at all.
    assert.equal(calculateAcos({ price: 500, unitCost: 400, targetProfitPercent: 50 }).targetAcos, 0);
});

test("form fields accept rupees with commas and reject the rest", () => {
    assert.equal(parseAmount("1,299"), 1299);
    assert.equal(parseAmount(" ₹ 49,999 "), 49999);
    assert.equal(parseAmount("12.5"), 12.5);
    assert.equal(parseAmount(""), undefined);
    assert.equal(parseAmount("abc"), undefined);
    assert.equal(parseAmount("-5"), undefined);
    assert.equal(round1(-0.04), 0);
});

test("the calculator page is linked and fits search results", async () => {
    const { readFileSync, existsSync } = await import("node:fs");
    const path = await import("node:path");
    const { ACOS_CALCULATOR } = await import("../lib/marketing-tools");
    const { SEARCH_DESCRIPTION_MAX, SEARCH_TITLE_MAX } = await import("../lib/marketing-search-snippets");
    const read = (file: string) => readFileSync(path.join(process.cwd(), file), "utf8");

    assert.ok(existsSync(path.join(process.cwd(), "app/(marketing)", ACOS_CALCULATOR.path, "page.js")));
    assert.ok(ACOS_CALCULATOR.metaTitle.length <= SEARCH_TITLE_MAX, `title is ${ACOS_CALCULATOR.metaTitle.length}`);
    assert.ok(ACOS_CALCULATOR.metaDescription.length <= SEARCH_DESCRIPTION_MAX, `description is ${ACOS_CALCULATOR.metaDescription.length}`);
    // Found from the Amazon page, the footer, the sitemap and llms.txt.
    assert.match(read("components/marketing/services/AmazonAdsPage.jsx"), /ACOS_CALCULATOR\.path/);
    assert.match(read("components/marketing/Footer.jsx"), /MARKETING_TOOLS/);
    assert.match(read("app/sitemap.ts"), /ACOS_CALCULATOR\.path/);
    assert.match(read("lib/marketing-llms.ts"), /ACOS_CALCULATOR\.path/);
    // The worked example in the answers matches the maths.
    const margin = calculateAcos({ price: 999, unitCost: 550, targetProfitPercent: 0 }).breakEvenAcos ?? 0;
    assert.equal(Math.round(margin), 45);
});

test("GST inside the price is taken out before the margin is worked out", () => {
    const result = calculateAcos({ price: 999, unitCost: 550, gstPercent: 18, targetProfitPercent: 0 });
    assert.equal(round1(result.netPrice), 846.6);
    assert.equal(round1(result.breakEvenAcos ?? 0), 35);
    // Blank or zero GST changes nothing.
    assert.equal(calculateAcos({ price: 999, unitCost: 550, targetProfitPercent: 0 }).netPrice, 999);
    assert.equal(calculateAcos({ price: 999, unitCost: 550, gstPercent: 0, targetProfitPercent: 0 }).netPrice, 999);
});

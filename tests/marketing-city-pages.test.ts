import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

import { MARKETING_CITY_PAGES, getMarketingCityOffice } from "../lib/marketing-cities";
import { SEARCH_DESCRIPTION_MAX, SEARCH_TITLE_MAX } from "../lib/marketing-search-snippets";
import { MARKETING_OFFICES } from "../lib/marketing-seo";

const read = (file: string) => readFileSync(path.join(process.cwd(), file), "utf8");

test("there is one page per real office, and no more", () => {
    assert.deepEqual(
        MARKETING_CITY_PAGES.map((page) => page.id).sort(),
        MARKETING_OFFICES.map((office) => office.id).sort(),
    );
    for (const page of MARKETING_CITY_PAGES) {
        assert.equal(page.path, `/locations/${page.id}`);
        const office = getMarketingCityOffice(page);
        assert.equal(office.city, page.city);
        // The visit answer gives this office's own address.
        assert.ok(page.faqs[0].answer.includes(office.address.postalCode), `${page.city} visit answer`);
    }
});

test("city pages fit search results and name their city", () => {
    for (const page of MARKETING_CITY_PAGES) {
        assert.ok(page.metaTitle.length <= SEARCH_TITLE_MAX, `${page.city} title is ${page.metaTitle.length}`);
        assert.ok(page.metaDescription.length <= SEARCH_DESCRIPTION_MAX, `${page.city} description is ${page.metaDescription.length}`);
        // Search titles may say "Bangalore", which many people type.
        assert.match(page.metaTitle, new RegExp(page.city === "Bengaluru" ? "Bengaluru|Bangalore" : page.city));
        assert.match(page.metaDescription, new RegExp(page.area));
    }
});

test("city pages are linked from the footer, contact page, sitemap and llms.txt", () => {
    assert.match(read("components/marketing/Footer.jsx"), /\/locations\/\$\{office\.id\}/);
    assert.match(read("app/(marketing)/contact/page.js"), /\/locations\/\$\{office\.id\}/);
    assert.match(read("app/sitemap.ts"), /MARKETING_CITY_PAGES/);
    assert.match(read("lib/marketing-llms.ts"), /MARKETING_CITY_PAGES/);
});

test("the two office pages differ, and use only the owner's figures and real projects", async () => {
    const { MARKETING_SERVICE_PAGES } = await import("../lib/marketing-service-pages");
    const { MARKETING_STATS, formatMarketingStat } = await import("../lib/marketing-stats");
    const { getPortfolioCaseStudies } = await import("../lib/marketing-portfolio");
    const own = new Set([...Object.values(MARKETING_STATS).map(formatMarketingStat), "#1"]);
    const published = new Set(getPortfolioCaseStudies().map((study) => study.slug));
    const slugs = MARKETING_SERVICE_PAGES.map((page) => page.slug).sort();
    const [first, second] = MARKETING_CITY_PAGES;
    assert.notDeepEqual(first.numbers, second.numbers);
    assert.notDeepEqual(first.serviceOrder, second.serviceOrder);
    for (const page of MARKETING_CITY_PAGES) {
        for (const item of page.numbers) assert.ok(own.has(item.value), `${page.city}: ${item.value}`);
        // Every service is listed, just in the city's own order.
        assert.deepEqual([...page.serviceOrder].sort(), slugs, page.city);
        for (const slug of page.projects ?? []) assert.ok(published.has(slug), `${page.city}: ${slug}`);
    }
});

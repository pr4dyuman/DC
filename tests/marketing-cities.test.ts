import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

import { MARKETING_LANDING_PAGES } from "../lib/marketing-landing-pages";
import { MARKETING_SERVICE_PAGES } from "../lib/marketing-service-pages";
import { MARKETING_OFFICES } from "../lib/marketing-seo";
import { SEARCH_DESCRIPTION_MAX, SEARCH_TITLE_MAX } from "../lib/marketing-search-snippets";

// The owner asked for both office cities on every page (December 2026):
// Jaipur and Bengaluru, never Jaipur alone.
const ROOT = process.cwd();
const read = (file: string) => readFileSync(path.join(ROOT, file), "utf8");
// "Bangalore" counts too: many people still search with it.
const namesBothCities = (text: string) => /Jaipur/.test(text) && /Bengaluru|Bangalore/.test(text);

function readMetadata(file: string) {
    const source = read(file);
    const title = source.match(/\n\s+title: "([^"]+)"/)?.[1] ?? "";
    const description = source.match(/description:\s+"([^"]+)"/)?.[1] ?? "";
    return { title, description };
}

test("both offices are real addresses in the structured data", () => {
    assert.deepEqual(MARKETING_OFFICES.map((office) => office.city), ["Jaipur", "Bengaluru"]);
});

test("every service page names both cities in its heading and search snippet", () => {
    for (const page of MARKETING_SERVICE_PAGES) {
        assert.ok(namesBothCities(page.titleParts.join(" ")), `${page.path} heading`);
        const { title, description } = readMetadata(`app/(marketing)${page.path}/layout.js`);
        assert.ok(namesBothCities(title), `${page.path} title: ${title}`);
        assert.ok(namesBothCities(description), `${page.path} description`);
        assert.ok(title.length <= SEARCH_TITLE_MAX, `${page.path} title is ${title.length} characters`);
        assert.ok(description.length <= SEARCH_DESCRIPTION_MAX, `${page.path} description is ${description.length} characters`);
    }
});

test("AI SEO and the industry pages name both cities", () => {
    for (const page of MARKETING_LANDING_PAGES) {
        assert.ok(namesBothCities(page.titleParts.join(" ")), `${page.path} heading`);
        assert.ok(namesBothCities(page.metaTitle), `${page.path} title: ${page.metaTitle}`);
        assert.ok(namesBothCities(page.metaDescription), `${page.path} description`);
        assert.ok(page.metaTitle.length <= SEARCH_TITLE_MAX, `${page.path} title is ${page.metaTitle.length} characters`);
        assert.ok(page.metaDescription.length <= SEARCH_DESCRIPTION_MAX, `${page.path} description`);
    }
});

test("the homepage, services, about, contact and industries pages name both cities", () => {
    for (const file of [
        "app/(marketing)/layout.tsx",
        "app/(marketing)/services/layout.js",
        "app/(marketing)/about/layout.js",
        "app/(marketing)/contact/layout.js",
        "app/(marketing)/industries/page.js",
    ]) {
        const { title, description } = readMetadata(file);
        assert.ok(namesBothCities(title), `${file} title: ${title}`);
        assert.ok(title.length <= SEARCH_TITLE_MAX, `${file} title is ${title.length} characters`);
        assert.ok(description.length <= SEARCH_DESCRIPTION_MAX, `${file} description is ${description.length} characters`);
    }
    assert.ok(namesBothCities(read("components/marketing/Footer.jsx")), "footer");
    assert.ok(namesBothCities(read("app/(marketing)/page.jsx")), "homepage");
    assert.ok(namesBothCities(read("app/(marketing)/og-image/route.tsx")), "share image");
});

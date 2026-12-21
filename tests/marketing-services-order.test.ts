import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

import nextConfig from "../next.config";
import { MARKETING_CONTACT_SERVICES } from "../lib/marketing-contact";
import { MARKETING_SERVICE_PAGES } from "../lib/marketing-service-pages";
import { AMAZON_ADS_DETAILS } from "../lib/marketing-service-pages/amazon-ads";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(path.join(ROOT, file), "utf8");
const PAID_FIRST = ["/services/performance-marketing", "/services/amazon-ads", "/services/meta-ads"];

// The owner asked for Performance Marketing, Amazon Ads and Meta Ads first.
test("paid ads come first in every list of services", () => {
    assert.deepEqual(
        MARKETING_SERVICE_PAGES.slice(0, 3).map((page) => page.path),
        PAID_FIRST,
    );
    assert.deepEqual(
        MARKETING_CONTACT_SERVICES.slice(0, 3).map((service) => service.slug),
        ["performance-marketing", "amazon-ads", "meta-ads"],
    );
    for (const file of ["components/marketing/Navigation.js", "components/marketing/Footer.jsx"]) {
        const source = read(file);
        const positions = [...PAID_FIRST, "/services/seo"].map((href) => source.indexOf(`"${href}"`));
        assert.ok(positions.every((position) => position > 0), `${file} links every paid service`);
        assert.deepEqual([...positions].sort((a, b) => a - b), positions, `${file} lists paid ads first, in order`);
    }
});

test("the old PPC address redirects to Performance Marketing", async () => {
    const redirects = await nextConfig.redirects!();
    const ppc = redirects.find((redirect) => redirect.source === "/services/ppc");
    assert.equal(ppc?.destination, "/services/performance-marketing");
    assert.equal((ppc as { statusCode?: number })?.statusCode, 301);
    // The old static page skips the extra hop.
    assert.equal(redirects.find((redirect) => redirect.source === "/ppc.html")?.destination, "/services/performance-marketing");
});

test("no page links to /services/ppc any more", () => {
    // The one place allowed to name it: the map that rewrites old links in
    // stored blog posts to the new page (tested in marketing-blog-cleanup).
    const allowed = new Set([path.join("lib", "marketing-blog-cleanup.ts")]);
    const offenders: string[] = [];
    const walk = (dir: string) => {
        for (const name of readdirSync(dir)) {
            const full = path.join(dir, name);
            if (statSync(full).isDirectory()) {
                walk(full);
            } else if (/\.(jsx?|tsx?|mjs|json)$/.test(name)) {
                const text = readFileSync(full, "utf8");
                const relative = path.relative(ROOT, full);
                if (/["'`]\/services\/ppc["'`]/.test(text) && !allowed.has(relative)) offenders.push(relative);
            }
        }
    };
    // Includes the retired-blog redirects (JSON) and the SEO check scripts.
    ["app", "components", "lib", "scripts"].forEach((dir) => walk(path.join(ROOT, dir)));
    assert.deepEqual(offenders, []);
});

test("the new service pages are in the sitemap, llms.txt and structured data", () => {
    for (const file of ["app/sitemap.ts", "lib/marketing-llms.ts", "lib/marketing-seo.ts"]) {
        const source = read(file);
        for (const href of PAID_FIRST) {
            assert.ok(source.includes(`"${href}"`), `${file} includes ${href}`);
        }
    }
});

test("the new pages' titles and descriptions fit in search results", async () => {
    for (const slug of ["performance-marketing", "amazon-ads", "meta-ads"]) {
        const layout = await import(`../app/(marketing)/services/${slug}/layout.js`);
        const title = String(layout.metadata.title);
        const description = String(layout.metadata.description);
        assert.ok(title.length <= 60, `${slug} title is ${title.length} characters`);
        assert.ok(description.length <= 160, `${slug} description is ${description.length} characters`);
    }
});

test("the Amazon page's proof and samples stay honest", () => {
    // The #1 Best Seller result is the owner's; the brand stays private.
    assert.match(AMAZON_ADS_DETAILS.proof.text, /#1 Best Seller/);
    assert.match(AMAZON_ADS_DETAILS.proof.note, /private/);
    // Every sample visual on the page is labelled "Example".
    const page = read("components/marketing/services/AmazonAdsPage.jsx");
    for (const name of ["SearchResultsExample", "WeeklyReportExample"]) {
        assert.ok(page.includes(`function ${name}`), `${name} is on the page`);
        const body = page.slice(page.indexOf(`function ${name}`), page.indexOf("\n}\n", page.indexOf(`function ${name}`)));
        assert.ok(body.includes("<ExampleTag"), `${name} shows the Example label`);
    }
    // The headline numbers are the owner's, from one shared list.
    assert.match(page, /MARKETING_STATS\.adSpend/);
    // Case studies show only once real ones are published: the shared
    // example is a Google Ads one and does not belong on the Amazon page.
    const results = page.slice(page.indexOf("async function PublishedResults"));
    assert.ok(results.indexOf("if (!studies.length)") < results.indexOf("<ServiceCaseStudies"), "no example fallback");
});

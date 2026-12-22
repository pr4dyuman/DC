import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

import { MARKETING_CITY_PAGES } from "../lib/marketing-cities";
import { MARKETING_LANDING_PAGES } from "../lib/marketing-landing-pages";
import { getPortfolioCaseStudies } from "../lib/marketing-portfolio";
import { MARKETING_SERVICE_PAGES } from "../lib/marketing-service-pages";
import { AMAZON_ADS_DETAILS } from "../lib/marketing-service-pages/amazon-ads";
import { MARKETING_TOOLS } from "../lib/marketing-tools";
import { MARKETING_STATS, formatMarketingStat } from "../lib/marketing-stats";

const read = (file: string) => readFileSync(path.join(process.cwd(), file), "utf8");
const storyPages = [...MARKETING_SERVICE_PAGES, ...MARKETING_LANDING_PAGES].filter((page) => page.story);

// The figures the owner gave; nothing else may be presented as ours.
const OWN_NUMBERS = new Set([...Object.values(MARKETING_STATS).map(formatMarketingStat), "#1", "24h"]);

// Words and patterns that read as machine-written.
const BANNED = [
    "—", "elevate", "unlock", "leverage", "seamless", "robust", "cutting-edge", "supercharge", "empower",
    "game-changer", "game changer", "in today's", "digital landscape", "whether you're", "whether you are",
    "not just ", "to the next level", "look no further", "delve", "tapestry", "ever-evolving",
];

function findBanned(label: string, value: unknown) {
    const text = JSON.stringify(value).toLowerCase();
    return BANNED.filter((word) => text.includes(word)).map((word) => `${label}: "${word}"`);
}

test("the newer pages each tell their own story", () => {
    const paths = storyPages.map((page) => page.path).sort();
    assert.deepEqual(paths, [
        "/industries/d2c-ecommerce",
        "/industries/fashion",
        "/industries/healthcare",
        "/industries/hotels",
        "/industries/jewellery",
        "/industries/skincare-beauty",
        "/services/ai-seo",
        "/services/meta-ads",
        "/services/performance-marketing",
    ]);
});

test("stories use only the owner's figures", () => {
    for (const page of storyPages) {
        for (const item of page.story!.numbers) {
            assert.ok(OWN_NUMBERS.has(item.value), `${page.path}: "${item.value}" is not one of the owner's figures`);
        }
    }
});

test("stories are complete and their tables line up", () => {
    const published = new Set(getPortfolioCaseStudies({ includeSamples: false }).map((study) => study.slug));
    for (const page of storyPages) {
        const { blocks } = page.story!;
        const types = blocks.map((block) => block.type);
        // FAQ data is sent to search engines, so the questions must be on the page.
        assert.ok(types.includes("faq"), `${page.path} shows its questions`);
        assert.ok(types.includes("price"), `${page.path} shows the price`);
        assert.ok(types.includes("links"), `${page.path} links onwards`);
        assert.ok(blocks.length >= 4, `${page.path} has enough sections`);
        for (const block of blocks) {
            assert.ok(block.title.trim(), `${page.path}: a section has no title`);
            if (block.type === "table") {
                for (const row of block.rows) assert.equal(row.length, block.columns.length, `${page.path}: ${block.title}`);
            }
            if (block.type === "work") {
                for (const slug of block.projects) assert.ok(published.has(slug), `${page.path}: ${slug} is not a published project`);
            }
        }
    }
});

test("pages are not copies of one another", () => {
    const orders = storyPages.map((page) => page.story!.blocks.map((block) => block.type).join(">"));
    assert.ok(new Set(orders).size >= Math.ceil(orders.length * 0.6), `section orders repeat too much: ${orders.join(" | ")}`);
    const visuals = storyPages.map((page) => page.story!.visual.type);
    assert.equal(new Set(visuals).size, visuals.length, `every story page needs its own hero picture: ${visuals}`);
});

test("made-up pictures are labelled Example; only the calendar uses real facts", () => {
    const visuals = read("components/marketing/story/visuals.jsx");
    const unlabelled = [...visuals.matchAll(/<Panel[^>]*example=\{false\}/g)];
    assert.equal(unlabelled.length, 1, "only the season calendar may skip the Example label");
    assert.match(visuals, /function SeasonVisual[\s\S]*?example=\{false\}/);
    assert.match(read("components/marketing/story/CommissionCalculator.jsx"), /Example/);
});

test("new copy has no machine-written phrases", () => {
    const found = [
        ...storyPages.flatMap((page) => findBanned(page.path, page)),
        ...MARKETING_CITY_PAGES.flatMap((page) => findBanned(page.path, page)),
        ...MARKETING_TOOLS.flatMap((tool) => findBanned(tool.path, tool)),
        ...findBanned("/services/amazon-ads", [MARKETING_SERVICE_PAGES.find((page) => page.slug === "amazon-ads"), AMAZON_ADS_DETAILS]),
    ];
    assert.deepEqual(found, []);
});

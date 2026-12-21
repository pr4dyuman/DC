import test from "node:test";
import assert from "node:assert/strict";

import { fitSearchDescription, fitSearchTitle, SEARCH_DESCRIPTION_MAX, SEARCH_TITLE_MAX } from "../lib/marketing-search-snippets";
import { getMarketingTemplates } from "../lib/marketing-templates";

test("titles and descriptions are shortened only when search results would cut them", () => {
    assert.equal(fitSearchTitle("Short title | Digital Corvids", "Short title"), "Short title | Digital Corvids");
    assert.equal(fitSearchTitle(`${"x".repeat(50)} | Digital Corvids`, "x"), "x");
    assert.equal(fitSearchDescription(["long ".repeat(40), "Fits."]), "Fits.");
    const cut = fitSearchDescription(["word ".repeat(60)]);
    assert.ok(cut.length <= SEARCH_DESCRIPTION_MAX && cut.endsWith("…"), cut);
});

// Mirrors app/(marketing)/templates/[slug]/page.jsx: every template page fits.
test("every template page's search title and description fit", () => {
    for (const template of getMarketingTemplates()) {
        const title = fitSearchTitle(`${template.metaTitle} | Digital Corvids`, template.metaTitle);
        const description = fitSearchDescription([
            `${template.summary} ${template.pageCount} pages, ${template.stack.slice(0, 2).join(" and ")}. ${template.priceLabel}.`,
            `${template.summary} ${template.priceLabel}.`,
            template.summary,
        ]);
        assert.ok(title.length <= SEARCH_TITLE_MAX, `${template.slug} title ${title.length}`);
        assert.ok(description.length <= SEARCH_DESCRIPTION_MAX, `${template.slug} description ${description.length}`);
    }
});

import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import { MARKETING_CONTACT_SERVICES } from "../lib/marketing-contact";
import {
  MARKETING_AI_SEO_PAGE,
  MARKETING_INDUSTRIES_PARENT,
  MARKETING_INDUSTRY_PAGES,
  MARKETING_LANDING_PAGES,
  getMarketingIndustryPage,
  getMarketingLandingPageMetadata,
} from "../lib/marketing-landing-pages";
import { MARKETING_SERVICE_PAGES, getServicePageContactService } from "../lib/marketing-service-pages";

test("each specialist page sits where its breadcrumb says", () => {
  assert.equal(MARKETING_AI_SEO_PAGE.path, "/services/ai-seo");
  assert.deepEqual(MARKETING_AI_SEO_PAGE.parent, { name: "Services", path: "/services" });

  for (const page of MARKETING_INDUSTRY_PAGES) {
    assert.equal(page.path, `${MARKETING_INDUSTRIES_PARENT.path}/${page.slug}`, `${page.slug} path`);
    assert.deepEqual(page.parent, MARKETING_INDUSTRIES_PARENT, `${page.slug} parent`);
    assert.equal(getMarketingIndustryPage(page.slug), page);
  }
  assert.equal(getMarketingIndustryPage("ai-seo"), null);
  assert.equal(getMarketingIndustryPage("unknown"), null);
});

test("no specialist page shares a path with another page", () => {
  const paths = [...MARKETING_SERVICE_PAGES, ...MARKETING_LANDING_PAGES].map((page) => page.path);
  assert.equal(new Set(paths).size, paths.length);
});

// The same checks as the six service pages, since they share a layout.
test("every specialist page has complete content", () => {
  const contactSlugs = new Set<string>(MARKETING_CONTACT_SERVICES.map((service) => service.slug));

  for (const page of MARKETING_LANDING_PAGES) {
    const label = page.path;
    assert.ok(existsSync(path.join(process.cwd(), "public", page.image.src)), `${label} illustration exists`);
    assert.equal(page.titleParts.join(" "), page.title, `${label} title parts make up the H1`);
    assert.equal(page.highlights.length, 4, `${label} has four highlights`);
    assert.equal(page.audience.length, 3, `${label} says who it is for`);
    assert.ok(page.deliverables.length >= 4, `${label} lists what is included`);
    for (const group of page.deliverables) {
      assert.ok(group.items.length >= 4 && group.text, `${label}: ${group.title} has a description and items`);
      assert.equal(group.heading.length, 2, `${label}: ${group.title} has a two-tone heading`);
      assert.ok(existsSync(path.join(process.cwd(), "public", group.image)), `${label}: ${group.title} illustration exists`);
    }
    assert.equal(page.process.length, 4, `${label} has four process steps`);
    assert.ok(page.faqs.length >= 4, `${label} answers common questions`);
    assert.ok(page.expectations.length >= 4, `${label} says what every plan includes`);
    assert.ok(page.seo.name && page.seo.description && page.seo.serviceType && page.seo.breadcrumbName, `${label} search data`);
    assert.ok(page.closing.accent.endsWith("?") && page.closing.title && page.closing.text, `${label} has a closing call to action`);
    for (const link of [...page.relatedLinks, ...page.relatedArticles]) {
      assert.match(link.href, /^(\/|https:\/\/)/, `${label}: ${link.title} has a real link`);
    }

    // Enquiries start on one of the contact form's services.
    assert.ok(page.contactService === null || contactSlugs.has(page.contactService), `${label} contact service`);
    assert.equal(getServicePageContactService(page), page.contactService, `${label} buttons open its contact service`);
    assert.ok(page.navLabel, `${label} has a short link label`);
    assert.ok(page.keywords.length >= 3, `${label} keywords`);
    // Search results cut longer titles and descriptions; the shared-link image
    // shows at most 72 characters of the H1 (app/(marketing)/og-image).
    assert.ok(page.metaTitle.length <= 60, `${label} title fits in search results (${page.metaTitle.length})`);
    assert.ok(page.metaDescription.length <= 160, `${label} description fits in search results (${page.metaDescription.length})`);
    assert.ok(page.title.length <= 72, `${label} H1 fits on the shared-link image`);
    // Short enough to read as one button; on narrow phones it wraps onto two lines.
    assert.ok(page.ctaLabel.length <= 28, `${label} button label is short (${page.ctaLabel.length})`);
  }
});

test("a specialist page's metadata names the page itself", () => {
  for (const page of MARKETING_LANDING_PAGES) {
    const metadata = getMarketingLandingPageMetadata(page);
    assert.equal(metadata.title, page.metaTitle);
    assert.equal(metadata.description, page.metaDescription);
    assert.match(String(metadata.alternates?.canonical), new RegExp(`${page.path}$`));
  }
});

// As with the service pages: visitors who want marketing help go to the
// contact form, not the Agency OS trial.
test("no specialist page links to the Agency OS trial", () => {
  const contentDir = path.join(process.cwd(), "lib", "marketing-landing-pages");
  for (const name of readdirSync(contentDir)) {
    assert.ok(!readFileSync(path.join(contentDir, name), "utf8").includes("/get-started"), name);
  }
});

// Prices are a business decision: until someone sets one, pages say
// "Custom quote" rather than showing a made-up number.
test("no specialist page shows a price nobody set", () => {
  for (const page of MARKETING_LANDING_PAGES) {
    assert.ok(page.pricing.from === null || /\d/.test(page.pricing.from), `${page.path} pricing`);
  }
});

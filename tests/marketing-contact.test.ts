import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import {
  MARKETING_CONTACT_BUDGETS,
  MARKETING_CONTACT_SERVICES,
  describeMarketingContactService,
  getMarketingContactBudget,
  getMarketingContactHref,
  getMarketingContactMessage,
  getMarketingContactService,
  getMarketingWhatsAppHref,
  normaliseMarketingContactLink,
  normaliseMarketingContactServiceChoice,
} from "../lib/marketing-contact";
import { getMarketingServicePage, getServicePageContactService } from "../lib/marketing-service-pages";

const SERVICES_DIR = path.join(process.cwd(), "app", "(marketing)", "services");

test("every contact service is a real service page", () => {
  for (const service of MARKETING_CONTACT_SERVICES) {
    assert.ok(
      existsSync(path.join(SERVICES_DIR, service.slug, "page.js")),
      `${service.slug} has no page at /services/${service.slug}`,
    );
  }
});

test("contact links name the service or the free plan", () => {
  assert.equal(getMarketingContactHref(), "/contact#contact-form");
  assert.equal(getMarketingContactHref({ service: "seo" }), "/contact?service=seo#contact-form");
  assert.equal(getMarketingContactHref({ intent: "plan" }), "/contact?intent=plan#contact-form");
});

test("contact messages start with the visitor's request", () => {
  assert.match(getMarketingContactMessage("seo", null), /interested in SEO for my business/);
  assert.match(getMarketingContactMessage("video-production-ad", null), /interested in video production/);
  assert.match(getMarketingContactMessage(null, "plan"), /free marketing plan/);

  // A named service wins over the plan intent; anything unknown starts empty.
  assert.match(getMarketingContactMessage("amazon-ads", "plan"), /interested in Amazon ads/);
  // Old links to the PPC page still fill in the form, as performance marketing.
  assert.match(getMarketingContactMessage("ppc", null), /interested in performance marketing/);
  assert.equal(getMarketingContactService("ppc")?.slug, "performance-marketing");
  assert.equal(getMarketingContactMessage("not-a-service", null), "");
  assert.equal(getMarketingContactMessage(null, "customise"), "");
  // Agency OS is a product, not a service a visitor can enquire about here.
  assert.equal(getMarketingContactService("agency-os"), undefined);
});

test("the WhatsApp link opens a chat about the page's service", () => {
  const text = (pathname: string | null) => new URL(getMarketingWhatsAppHref(pathname)).searchParams.get("text");

  assert.ok(getMarketingWhatsAppHref("/").startsWith("https://wa.me/918003177679?text="));
  assert.equal(text("/"), "Hi Digital Corvids, I'd like to know more about your services.");
  assert.match(text("/services/seo") ?? "", /your SEO services/);
  assert.match(text("/agency-os") ?? "", /Agency OS/);
  assert.match(text("/products") ?? "", /your products/);
  assert.match(text("/templates/sugo-restaurant") ?? "", /your website templates/);
  assert.match(text(null) ?? "", /your services/);
});

// Service pages once sent "Get started" to the Agency OS free trial
// (/get-started), so visitors who wanted marketing help landed on software
// signup instead of an enquiry.
test("service pages send visitors to the contact form, not the Agency OS trial", () => {
  // Every service page renders the shared layout with its own content...
  for (const service of MARKETING_CONTACT_SERVICES) {
    const source = readFileSync(path.join(SERVICES_DIR, service.slug, "page.js"), "utf8");
    assert.ok(source.includes(`getMarketingServicePage("${service.slug}")`), `/services/${service.slug} uses its own content`);
    assert.equal(getMarketingServicePage(service.slug).path, `/services/${service.slug}`);
  }

  // ...whose buttons open the contact form for that service.
  const layout = readFileSync(path.join(process.cwd(), "components", "marketing", "services", "ServicePage.jsx"), "utf8");
  assert.ok(layout.includes("getServicePageContactService(service)"), "the layout's buttons name the service");
  for (const service of MARKETING_CONTACT_SERVICES) {
    assert.equal(getServicePageContactService(getMarketingServicePage(service.slug)), service.slug);
  }

  const contentDir = path.join(process.cwd(), "lib", "marketing-service-pages");
  for (const file of [layout, ...readdirSync(contentDir).map((name) => readFileSync(path.join(contentDir, name), "utf8"))]) {
    assert.ok(!file.includes("/get-started"), "no service page links to the Agency OS trial");
  }
});

test("the form's service answer keeps only known services, renamed ones and not-sure", () => {
  assert.equal(normaliseMarketingContactServiceChoice("amazon-ads"), "amazon-ads");
  assert.equal(normaliseMarketingContactServiceChoice(" ppc "), "performance-marketing");
  assert.equal(normaliseMarketingContactServiceChoice("not-sure"), "not-sure");
  assert.equal(normaliseMarketingContactServiceChoice("casino"), "");
  assert.equal(normaliseMarketingContactServiceChoice(5), "");
  assert.equal(normaliseMarketingContactServiceChoice(undefined), "");

  assert.equal(describeMarketingContactService("amazon-ads"), "Amazon ads");
  assert.equal(describeMarketingContactService("ppc"), "Performance marketing");
  assert.equal(describeMarketingContactService("not-sure"), "Not sure yet");
  assert.equal(describeMarketingContactService(""), "");
});

test("budget bands are unique and unknown budgets are dropped", () => {
  const values = MARKETING_CONTACT_BUDGETS.map((budget) => budget.value);
  assert.equal(new Set(values).size, values.length);
  assert.equal(getMarketingContactBudget("50k-1l")?.label, "₹50,000 to ₹1 lakh a month");
  assert.equal(getMarketingContactBudget("1 crore"), undefined);
  assert.equal(getMarketingContactBudget(undefined), undefined);
});

test("the store link field keeps real links and drops everything else", () => {
  assert.equal(normaliseMarketingContactLink("yourstore.com"), "https://yourstore.com/");
  assert.equal(normaliseMarketingContactLink(" amazon.in/dp/B0ABC12345 "), "https://amazon.in/dp/B0ABC12345");
  assert.equal(
    normaliseMarketingContactLink("https://www.amazon.in/stores/Brand/page/ABC?ref=x"),
    "https://www.amazon.in/stores/Brand/page/ABC?ref=x",
  );
  assert.equal(normaliseMarketingContactLink("http://shop.example.co.in"), "http://shop.example.co.in/");
  for (const bad of [
    "",
    "   ",
    "no website yet",
    "localhost",
    "javascript:alert(1)",
    "<script>alert(1)</script>",
    "https://bad..com",
    "ftp://files.example.com",
    `https://example.com/${"a".repeat(300)}`,
    42,
    null,
  ]) {
    assert.equal(normaliseMarketingContactLink(bad), "", String(bad));
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

import { MARKETING_AI_SEO_PAGE } from "../lib/marketing-landing-pages";
import { getMarketingServicePage } from "../lib/marketing-service-pages";
import {
  MARKETING_ADDRESS,
  MARKETING_GOOGLE_PROFILE_URL,
  MARKETING_HOURS,
  MARKETING_OFFICES,
  MARKETING_PHONE_ALT_E164,
  MARKETING_PHONE_E164,
  MARKETING_SOCIAL_PROFILES,
  formatMarketingAddress,
  getMarketingDirectionsHref,
  getMarketingOrganizationJsonLd,
} from "../lib/marketing-seo";

test("both offices have a full address with a PIN code", () => {
  assert.deepEqual(
    MARKETING_OFFICES.map((office) => [office.city, office.address.postalCode]),
    [
      ["Jaipur", "302001"],
      ["Bengaluru", "560102"],
    ],
  );
  assert.equal(MARKETING_ADDRESS, MARKETING_OFFICES[0].address);
  assert.equal(
    formatMarketingAddress(MARKETING_OFFICES[0].address),
    "105, Alokik Heights, Near Ahinsa Circle, C Scheme, Jaipur, Rajasthan 302001",
  );
  assert.ok(getMarketingDirectionsHref(MARKETING_ADDRESS).startsWith("https://www.google.com/maps/search/?api=1&query=105%2C%20Alokik"));
});

test("the business data Google reads has both offices, the hours, both numbers and the profile", () => {
  const organization = getMarketingOrganizationJsonLd();

  assert.equal(organization.address.postalCode, "302001");
  assert.equal(organization.location.length, 2);
  assert.deepEqual(
    organization.location.map((place) => place.address.postalCode),
    ["302001", "560102"],
  );
  assert.deepEqual(organization.openingHoursSpecification, [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ]);
  assert.equal(MARKETING_HOURS.shortLabel, "Mon–Sat, 10am–7pm");
  assert.deepEqual(
    organization.contactPoint.map((point) => point.telephone),
    [MARKETING_PHONE_E164, MARKETING_PHONE_ALT_E164],
  );
  assert.ok(MARKETING_SOCIAL_PROFILES.includes(MARKETING_GOOGLE_PROFILE_URL));
});

test("monthly services show the starting price; websites and video stay a custom quote", () => {
  for (const slug of [
    "performance-marketing",
    "amazon-ads",
    "meta-ads",
    "seo",
    "social-media-marketing",
    "influencer-marketing",
  ]) {
    assert.equal(getMarketingServicePage(slug)?.pricing.from, "₹49,999 a month", slug);
  }
  assert.equal(MARKETING_AI_SEO_PAGE.pricing.from, "₹49,999 a month");
  for (const slug of ["web-development", "video-production-ad"]) {
    assert.equal(getMarketingServicePage(slug)?.pricing.from, null, slug);
  }
});

test("no page still gives the old Malviya Nagar address", () => {
  const roots = ["app", "components", "lib"].map((dir) => path.join(process.cwd(), dir));
  const offenders: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = path.join(dir, name);
      if (statSync(full).isDirectory()) {
        walk(full);
      } else if (/\.(js|jsx|ts|tsx)$/.test(name) && /malviya/i.test(readFileSync(full, "utf8"))) {
        offenders.push(path.relative(process.cwd(), full));
      }
    }
  };
  roots.forEach(walk);
  assert.deepEqual(offenders, []);
});

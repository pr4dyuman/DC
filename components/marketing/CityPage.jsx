import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";

import ButtonLink from "@/components/marketing/ui/ButtonLink";
import CtaBand from "@/components/marketing/ui/CtaBand";
import FaqList, { getFaqJsonLd } from "@/components/marketing/ui/FaqList";
import { Breadcrumbs } from "@/components/marketing/ui/PageHero";
import { PageSection, SectionIntro } from "@/components/marketing/ui/PageSection";
import { MARKETING_CITY_PAGES, getMarketingCityOffice } from "@/lib/marketing-cities";
import { getMarketingContactHref } from "@/lib/marketing-contact";
import {
  MARKETING_EMAIL,
  MARKETING_HOURS,
  MARKETING_PHONE,
  MARKETING_PHONE_ALT,
  MARKETING_PHONE_ALT_E164,
  MARKETING_PHONE_E164,
  MARKETING_SITE_URL,
  getMarketingBreadcrumbJsonLd,
  getMarketingDirectionsHref,
  serializeMarketingJsonLd,
} from "@/lib/marketing-seo";
import { MARKETING_SERVICE_PAGES } from "@/lib/marketing-service-pages";
import { MARKETING_CLIENT_INDUSTRIES, MARKETING_STATS, formatMarketingStat } from "@/lib/marketing-stats";

// /locations/<city>: one page per office (lib/marketing-cities.ts). Numbers
// first, a line of text per section, the office's own address and hours.

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EE30]";

const CITY_NUMBERS = [
  { value: "#1", label: "Amazon Best Seller result", highlight: true },
  { value: formatMarketingStat(MARKETING_STATS.adSpend), label: MARKETING_STATS.adSpend.label },
  { value: formatMarketingStat(MARKETING_STATS.happyClients), label: MARKETING_STATS.happyClients.label },
  { value: formatMarketingStat(MARKETING_STATS.years), label: MARKETING_STATS.years.label },
];

function getStructuredData(page, office) {
  const url = `${MARKETING_SITE_URL}${page.path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${url}#office`,
      name: `Digital Corvids ${page.city}`,
      url,
      telephone: MARKETING_PHONE_E164,
      email: MARKETING_EMAIL,
      address: { "@type": "PostalAddress", ...office.address },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: MARKETING_HOURS.dayOfWeek,
          opens: MARKETING_HOURS.opens,
          closes: MARKETING_HOURS.closes,
        },
      ],
      areaServed: [
        { "@type": "City", name: page.city },
        { "@type": "Country", name: "India" },
      ],
      parentOrganization: { "@id": `${MARKETING_SITE_URL}/#organization` },
    },
    getMarketingBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: `${page.city} office`, path: page.path },
    ]),
    getFaqJsonLd(page.faqs),
  ];
}

export default function CityPage({ page }) {
  const office = getMarketingCityOffice(page);
  const otherPage = MARKETING_CITY_PAGES.find((item) => item.id !== page.id);
  const contactHref = getMarketingContactHref({ intent: "plan" });

  return (
    <main className="bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeMarketingJsonLd(getStructuredData(page, office)) }}
      />

      <section className="relative overflow-hidden border-b border-white/10 px-[var(--site-gutter)] pb-12 pt-8 sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full bg-[#F5EE30]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-[var(--site-content)]">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: `${page.city} office` }]} />
          <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="m-0 inline-flex items-center gap-2 rounded-full border border-[#F5EE30]/40 bg-[#F5EE30]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F5EE30]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Our {page.area} office
              </p>
              <h1 className="mt-6 font-suifak uppercase leading-[0.9]">
                <span className="block text-white text-[clamp(2.4rem,5vw,4.8rem)]">Digital Marketing Agency</span>
                <span className="mt-2 block text-[#F5EE30] text-[clamp(2rem,4vw,3.8rem)]">in {page.city}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">{page.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={contactHref} arrow>
                  Get a free marketing plan
                </ButtonLink>
                <ButtonLink href={getMarketingDirectionsHref(office.address)} variant="secondary" external>
                  Get directions
                </ButtonLink>
              </div>
            </div>

            <div className="border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <h2 className="m-0 text-xl font-bold uppercase">{page.city} office</h2>
              <ul className="m-0 mt-5 flex list-none flex-col gap-4 p-0 text-base leading-7 text-gray-300">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1.5 h-4 w-4 shrink-0 text-[#F5EE30]" aria-hidden="true" />
                  <address className="not-italic">
                    {office.address.streetAddress}
                    <br />
                    {office.address.addressLocality}, {office.address.addressRegion} {office.address.postalCode}
                  </address>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-1.5 h-4 w-4 shrink-0 text-[#F5EE30]" aria-hidden="true" />
                  {MARKETING_HOURS.label}
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-1.5 h-4 w-4 shrink-0 text-[#F5EE30]" aria-hidden="true" />
                  <span>
                    <a href={`tel:${MARKETING_PHONE_E164}`} className={`text-white hover:text-[#F5EE30] ${focusRing}`}>
                      {MARKETING_PHONE}
                    </a>
                    <span aria-hidden="true"> · </span>
                    <a href={`tel:${MARKETING_PHONE_ALT_E164}`} className={`text-white hover:text-[#F5EE30] ${focusRing}`}>
                      {MARKETING_PHONE_ALT}
                    </a>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <dl className="m-0 mt-12 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-4">
            {CITY_NUMBERS.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end gap-2 bg-black p-5 sm:p-6">
                <dt className="text-xs font-bold uppercase leading-5 tracking-[0.12em] text-white/70">{item.label}</dt>
                <dd
                  className={`m-0 font-suifak leading-none text-[clamp(2.4rem,4vw,3.5rem)] ${
                    item.highlight ? "text-[#F5EE30]" : "text-white"
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PageSection labelledBy={`${page.id}-services`} bordered={false}>
        <SectionIntro id={`${page.id}-services`} eyebrow="Services" title="What We Run" accent={`In ${page.city}`} />
        <ul className="m-0 mt-8 grid list-none gap-px overflow-hidden border border-white/10 bg-white/10 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {MARKETING_SERVICE_PAGES.map((service) => {
            const [first, second] = service.cardTitle || service.titleParts;
            return (
              <li key={service.path} className="bg-black">
                <Link
                  href={service.path}
                  prefetch={false}
                  className={`group flex h-full items-center justify-between gap-4 p-5 text-lg font-bold uppercase leading-tight transition-colors hover:bg-white/[0.04] sm:p-6 ${focusRing}`}
                >
                  <span>
                    {first} {second}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#F5EE30] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </PageSection>

      <PageSection labelledBy={`${page.id}-industries`}>
        <SectionIntro id={`${page.id}-industries`} eyebrow="Our Clients" title="Industries" accent="We Work With" />
        <ul className="m-0 mt-8 flex list-none flex-wrap gap-3 p-0">
          {MARKETING_CLIENT_INDUSTRIES.map((industry) => (
            <li key={industry} className="rounded-full border border-white/15 px-5 py-2.5 text-base font-bold uppercase tracking-[0.06em]">
              {industry}
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection labelledBy={`${page.id}-faqs`}>
        <SectionIntro id={`${page.id}-faqs`} eyebrow="Common Questions" title={`${page.city},`} accent="Answered" />
        <FaqList items={page.faqs} />
        {otherPage ? (
          <p className="m-0 mt-10 text-base leading-7 text-gray-300">
            Our other office:{" "}
            <Link
              href={otherPage.path}
              prefetch={false}
              className={`font-bold text-white underline decoration-[#F5EE30] underline-offset-4 hover:text-[#F5EE30] ${focusRing}`}
            >
              {otherPage.area}, {otherPage.city}
            </Link>
            .
          </p>
        ) : null}
      </PageSection>

      <CtaBand
        title="Grow your"
        accent={`${page.city} business?`}
        text="Tell us about your business. We reply within 24 hours with a free plan."
        primaryLabel="Get a free marketing plan"
        primaryHref={contactHref}
        whatsappPath={page.path}
      />
    </main>
  );
}

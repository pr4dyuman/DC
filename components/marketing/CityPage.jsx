import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Month, Section, Work } from "@/components/marketing/story/blocks";
import NumbersSentence from "@/components/marketing/story/NumbersSentence";
import ButtonLink from "@/components/marketing/ui/ButtonLink";
import CtaBand from "@/components/marketing/ui/CtaBand";
import FaqList, { getFaqJsonLd } from "@/components/marketing/ui/FaqList";
import { Breadcrumbs } from "@/components/marketing/ui/PageHero";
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

// /locations/<city>: one page per office (lib/marketing-cities.ts), laid out
// around the office itself: its address card, what the city sells, and
// websites we have built.

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EE30]";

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

// The office as a visiting card.
function AddressCard({ page, office }) {
  return (
    <div className="bg-white p-6 text-black sm:p-8">
      <p className="m-0 font-suifak text-4xl uppercase leading-none sm:text-5xl">{page.area}</p>
      <p className="m-0 mt-1 text-sm font-bold uppercase tracking-[0.2em] text-black/60">{page.city}</p>
      <address className="mt-6 text-base not-italic leading-7">
        {office.address.streetAddress}
        <br />
        {office.address.addressLocality}, {office.address.addressRegion} {office.address.postalCode}
      </address>
      <p className="m-0 mt-4 text-base leading-7">{MARKETING_HOURS.label}</p>
      <p className="m-0 mt-4 text-lg font-bold leading-8">
        <a href={`tel:${MARKETING_PHONE_E164}`} className={`underline-offset-4 hover:underline ${focusRing}`}>
          {MARKETING_PHONE}
        </a>
        <br />
        <a href={`tel:${MARKETING_PHONE_ALT_E164}`} className={`underline-offset-4 hover:underline ${focusRing}`}>
          {MARKETING_PHONE_ALT}
        </a>
      </p>
      <p className="m-0 mt-1 text-base">
        <a href={`mailto:${MARKETING_EMAIL}`} className={`break-all underline underline-offset-4 ${focusRing}`}>
          {MARKETING_EMAIL}
        </a>
      </p>
      <a
        href={getMarketingDirectionsHref(office.address)}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 inline-block bg-black px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#F5EE30] hover:text-black ${focusRing}`}
      >
        Get directions
        <span className="sr-only"> to our {page.city} office (opens in a new tab)</span>
      </a>
    </div>
  );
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

      <section className="px-[var(--site-gutter)] pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pt-12">
        <div className="mx-auto max-w-[var(--site-content)]">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: `${page.city} office` }]} />
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <div>
              <p className="m-0 text-sm font-bold uppercase tracking-[0.16em] text-[#F5EE30]">Visit our office</p>
              <h1 className="m-0 mt-4 font-suifak uppercase leading-[0.9]">
                <span className="block text-white text-[clamp(2rem,5.2vw,4.9rem)]">Digital Marketing Agency</span>{" "}
                <span className="mt-2 block text-balance text-[#F5EE30] text-[clamp(1.5rem,3.6vw,3.4rem)]">
                  in {page.area}, {page.city}
                </span>
              </h1>
              <p className="m-0 mt-6 max-w-xl text-lg leading-8 text-gray-300">{page.intro}</p>
              <div className="mt-8 flex flex-col sm:flex-row">
                <ButtonLink href={contactHref} arrow>
                  Get a free marketing plan
                </ButtonLink>
              </div>
            </div>
            <AddressCard page={page} office={office} />
          </div>
        </div>
      </section>

      <NumbersSentence items={page.numbers} />

      <Section id={`${page.id}-sectors`} title={page.sectorsTitle}>
        <ul className="m-0 list-none border-t border-white/10 p-0">
          {page.sectors.map((sector) => (
            <li key={sector.name} className="grid gap-2 border-b border-white/10 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_13rem] sm:items-baseline sm:gap-8">
              <p className="m-0 text-lg font-bold leading-7">{sector.name}</p>
              <p className="m-0 text-base leading-7 text-gray-300">{sector.how}</p>
              <Link
                href={sector.href}
                prefetch={false}
                className={`text-sm font-bold uppercase tracking-[0.1em] text-[#F5EE30] underline-offset-4 hover:underline ${focusRing}`}
              >
                {sector.linkLabel}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {page.steps ? (
        <Section id={`${page.id}-steps`} title={page.steps.title} tone="yellow">
          <Month steps={page.steps.items} tone="yellow" />
        </Section>
      ) : null}

      {page.projects ? (
        <Section id={`${page.id}-work`} title="Websites we've built" wide>
          <Work projects={page.projects} />
        </Section>
      ) : null}

      <Section id={`${page.id}-services`} title={`Services from our ${page.area} office`}>
        <ul className="m-0 grid list-none gap-x-10 p-0 sm:grid-cols-2">
          {page.serviceOrder.map((slug) => MARKETING_SERVICE_PAGES.find((service) => service.slug === slug)).map((service) => {
            const [first, second] = service.cardTitle || service.titleParts;
            return (
              <li key={service.path} className="border-b border-white/10">
                <Link href={service.path} prefetch={false} className={`flex items-center justify-between gap-4 py-3 text-lg leading-7 transition-colors hover:text-[#F5EE30] ${focusRing}`}>
                  {first} {second}
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#F5EE30]" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id={`${page.id}-faqs`} title={`Before you visit`}>
        <FaqList items={page.faqs} />
        {otherPage ? (
          <p className="m-0 mt-8 text-base leading-7 text-gray-300">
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
      </Section>

      <CtaBand
        eyebrow={null}
        title={page.closing.title}
        accent={page.closing.accent}
        text={page.closing.text}
        primaryLabel="Get a free marketing plan"
        primaryHref={contactHref}
        whatsappPath={page.path}
      />
    </main>
  );
}

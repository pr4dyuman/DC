import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Eye,
  Megaphone,
  Package,
  Search,
  ShoppingCart,
  Star,
  Trophy,
} from "lucide-react";

import ServiceCaseStudies from "@/components/marketing/portfolio/ServiceCaseStudies";
import { LinkList, getServicePageStructuredData } from "@/components/marketing/services/ServicePage";
import ButtonLink from "@/components/marketing/ui/ButtonLink";
import CtaBand from "@/components/marketing/ui/CtaBand";
import FaqList from "@/components/marketing/ui/FaqList";
import { Breadcrumbs } from "@/components/marketing/ui/PageHero";
import { Eyebrow, PageSection, SectionIntro } from "@/components/marketing/ui/PageSection";
import { getMarketingContactHref } from "@/lib/marketing-contact";
import { loadServiceCaseStudies } from "@/lib/marketing-portfolio-store";
import { AMAZON_ADS_DETAILS } from "@/lib/marketing-service-pages/amazon-ads";
import { serializeMarketingJsonLd } from "@/lib/marketing-seo";
import { MARKETING_STATS, formatMarketingStat } from "@/lib/marketing-stats";
import { ACOS_CALCULATOR } from "@/lib/marketing-tools";

// /services/amazon-ads: our strongest service, with its own design rather
// than the shared ServicePage layout. Content: lib/marketing-service-pages/
// amazon-ads.ts. The owner asked for numbers first and few words, so every
// section leads with a figure and keeps its text to a line. Sample visuals
// (the search result and the weekly report) are marked "Example": they are
// not client data. The headline numbers are the owner's (lib/marketing-stats.ts).

const AD_TYPE_ICONS = [ShoppingCart, Megaphone, Eye];

const HEADLINE_NUMBERS = [
  { value: "#1", label: "Best Seller in its category", highlight: true },
  { value: formatMarketingStat(MARKETING_STATS.adSpend), label: MARKETING_STATS.adSpend.label, note: "Across all ad platforms" },
  { value: formatMarketingStat(MARKETING_STATS.happyClients), label: MARKETING_STATS.happyClients.label },
  { value: formatMarketingStat(MARKETING_STATS.ecomPartners), label: MARKETING_STATS.ecomPartners.label },
  { value: formatMarketingStat(MARKETING_STATS.years), label: MARKETING_STATS.years.label },
];

function padCount(value) {
  return String(value).padStart(2, "0");
}

function ExampleTag({ className = "" }) {
  return (
    <span
      className={`rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black ${className}`}
    >
      Example
    </span>
  );
}

function Stars({ filled }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <Star
          key={index}
          className={`h-3 w-3 ${index < filled ? "fill-[#F5EE30] text-[#F5EE30]" : "text-white/30"}`}
        />
      ))}
    </span>
  );
}

// One row of the example search results.
function ResultRow({ name, detail, sponsored, bestSeller, rating, reviews, price, highlight }) {
  return (
    <li
      className={`flex gap-3 rounded-xl border p-3 sm:gap-4 ${
        highlight ? "border-[#F5EE30]/60 bg-[#F5EE30]/[0.07]" : "border-white/10 bg-white/[0.02]"
      }`}
    >
      <div
        className={`grid h-16 w-16 shrink-0 place-items-center rounded-lg sm:h-20 sm:w-20 ${
          highlight ? "bg-[#F5EE30] text-black" : "bg-white/10 text-white/50"
        }`}
        aria-hidden="true"
      >
        <Package className="h-7 w-7 sm:h-8 sm:w-8" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {bestSeller ? (
            <span className="rounded bg-[#F5EE30] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-black">
              #1 Best Seller
            </span>
          ) : null}
          {sponsored ? <span className="text-[10px] uppercase tracking-[0.14em] text-white/60">Sponsored</span> : null}
        </div>
        <p className={`m-0 mt-1 truncate text-sm font-bold ${highlight ? "text-white" : "text-white/70"}`}>{name}</p>
        <p className="m-0 truncate text-xs text-white/60">{detail}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/60">
          <Stars filled={rating} />
          <span>{reviews}</span>
          <span className={`ml-auto font-bold ${highlight ? "text-[#F5EE30]" : "text-white/70"}`}>{price}</span>
        </div>
      </div>
    </li>
  );
}

// The header's picture: a sponsored product at the top of Amazon-style
// search results. Generic, made-up listings, marked "Example".
function SearchResultsExample() {
  return (
    <figure className="relative m-0 w-full">
      <ExampleTag className="absolute -top-3 right-5 z-10" />
      <div className="rounded-2xl border border-white/15 bg-[#0d0d0d] p-4 shadow-[0_40px_90px_-40px_rgba(245,238,48,0.45)] sm:p-5">
        <div className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-sm text-black">
          <Search className="h-4 w-4 shrink-0 text-black/50" aria-hidden="true" />
          <span className="truncate">vitamin c face serum</span>
        </div>
        <p className="m-0 mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Results</p>
        <ul className="m-0 mt-3 flex list-none flex-col gap-3 p-0">
          <ResultRow
            highlight
            sponsored
            bestSeller
            name="Your product"
            detail="Vitamin C serum, 30 ml"
            rating={5}
            reviews="2,184 ratings"
            price="₹549"
          />
          <ResultRow sponsored name="Competitor A" detail="Face serum, 30 ml" rating={4} reviews="912 ratings" price="₹599" />
          <ResultRow name="Competitor B" detail="Serum, 20 ml" rating={4} reviews="340 ratings" price="₹449" />
        </ul>
      </div>
      <figcaption className="sr-only">
        Example: a sponsored product marked #1 Best Seller at the top of Amazon search results, above two competitors.
      </figcaption>
    </figure>
  );
}

// The owner's numbers, big, under the header.
function HeadlineNumbers() {
  return (
    <dl className="m-0 mt-12 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-5">
      {HEADLINE_NUMBERS.map((item, index) => (
        <div
          key={item.label}
          className={`flex flex-col-reverse justify-end gap-2 bg-black p-5 sm:p-6 ${index === 0 ? "col-span-2 lg:col-span-1" : ""}`}
        >
          <dt className="text-xs font-bold uppercase leading-5 tracking-[0.12em] text-white/70">
            {item.label}
            {item.note ? <span className="block font-normal normal-case tracking-normal text-white/60">{item.note}</span> : null}
          </dt>
          <dd
            className={`m-0 font-suifak leading-none text-[clamp(2.6rem,4.2vw,3.75rem)] ${
              item.highlight ? "text-[#F5EE30]" : "text-white"
            }`}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function WeeklyReportExample({ report, weeks }) {
  return (
    <figure className="relative m-0">
      <ExampleTag className="absolute -top-3 right-5 z-10" />
      <div className="rounded-2xl border border-white/15 bg-[#0d0d0d] p-5 sm:p-6">
        <p className="m-0 text-xs font-bold uppercase tracking-[0.2em] text-white/60">Weekly report</p>
        <dl className="m-0 mt-4 grid grid-cols-2 gap-3">
          {report.map((item) => {
            const TrendIcon = item.trend === "down" ? ArrowDownRight : ArrowUpRight;
            return (
              <div key={item.label} className="rounded-xl bg-white/[0.04] p-3 sm:p-4">
                <dt className="text-xs font-bold tracking-[0.08em] text-white/60">{item.label}</dt>
                <dd className="m-0 mt-1 flex items-center gap-1.5 text-xl font-bold text-white sm:text-2xl">
                  {item.value}
                  <TrendIcon className="h-4 w-4 text-[#F5EE30]" aria-hidden="true" />
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="m-0 mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">Sales, last 8 weeks</p>
        <div className="mt-3 flex h-24 items-end gap-2" aria-hidden="true">
          {weeks.map((height, index) => (
            <span
              key={index}
              className={`flex-1 rounded-t ${index === weeks.length - 1 ? "bg-[#F5EE30]" : "bg-white/20"}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
      <figcaption className="sr-only">
        Example: a weekly report with ACoS and TACoS falling, ROAS and orders rising, and sales growing over eight weeks.
      </figcaption>
    </figure>
  );
}

// Real ad case studies, once the owner publishes them in Super Admin. Until
// then nothing shows here: the shared example is a Google Ads one, which
// does not belong on the Amazon page.
async function PublishedResults({ service }) {
  const studies = await loadServiceCaseStudies(service.caseStudies.services);
  if (!studies.length) {
    return null;
  }

  return (
    <div id="results" className="scroll-mt-6 border-t border-white/10 bg-black px-[var(--site-gutter)] pt-14 sm:pt-16 lg:pt-20">
      <div className="mx-auto max-w-[var(--site-content)]">
        <ServiceCaseStudies
          contactService={service.slug}
          services={service.caseStudies.services}
          title={service.caseStudies.title}
          linkLabel={service.caseStudies.linkLabel}
        />
      </div>
    </div>
  );
}

export default function AmazonAdsPage({ service }) {
  const contactHref = getMarketingContactHref({ service: service.slug });
  const details = AMAZON_ADS_DETAILS;
  const adTypes = service.deliverables.slice(0, 3);

  return (
    <main className="bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeMarketingJsonLd(getServicePageStructuredData(service)) }}
      />

      {/* Header: heading, one line, the example result and the numbers */}
      <section className="relative overflow-hidden border-b border-white/10 px-[var(--site-gutter)] pb-12 pt-8 sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full bg-[#F5EE30]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-[var(--site-content)]">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: service.seo.breadcrumbName },
            ]}
          />
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="m-0 inline-flex items-center gap-2 rounded-full border border-[#F5EE30]/40 bg-[#F5EE30]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F5EE30]">
                <Trophy className="h-4 w-4" aria-hidden="true" />
                {service.eyebrow}
              </p>
              <h1 className="mt-6 font-suifak uppercase leading-[0.9]">
                <span className="block text-white text-[clamp(2.6rem,5.4vw,5.2rem)]">{service.titleParts[0]}</span>
                <span className="mt-2 block text-balance text-[#F5EE30] text-[clamp(1.6rem,3.1vw,3rem)]">
                  {service.titleParts[1]}
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">{details.heroLine}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={contactHref} arrow>
                  {service.ctaLabel}
                </ButtonLink>
                <ButtonLink href="#proof" variant="secondary">
                  {service.resultsLabel}
                </ButtonLink>
              </div>
            </div>
            <SearchResultsExample />
          </div>
          <HeadlineNumbers />
        </div>
      </section>

      {/* The #1 Best Seller result. The brand stays private. */}
      <section
        id="proof"
        aria-labelledby="amazon-proof"
        className="scroll-mt-6 bg-[#F5EE30] px-[var(--site-gutter)] py-12 text-black sm:py-14 lg:py-16"
      >
        <div className="mx-auto grid max-w-[var(--site-content)] items-center gap-6 sm:gap-8 lg:grid-cols-[auto_1fr_auto] lg:gap-12">
          <p className="m-0 font-suifak leading-[0.8] text-[clamp(5.5rem,15vw,11rem)]" aria-hidden="true">
            {details.proof.stat}
          </p>
          <div>
            <h2 id="amazon-proof" className="m-0 text-3xl font-bold uppercase leading-tight sm:text-4xl">
              <span className="sr-only">{details.proof.stat} </span>
              {details.proof.label} in its category
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-black/75 sm:text-lg">
              {details.proof.text} {details.proof.note}
            </p>
          </div>
          <div>
            <ButtonLink href={contactHref} variant="dark" arrow>
              Get the same audit
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* The three Amazon ad types: a line and three tags each */}
      <PageSection labelledBy="amazon-ad-types" bordered={false}>
        <SectionIntro id="amazon-ad-types" eyebrow="What We Run" title="Three Ad Types," accent="One Plan" />
        <ol className="m-0 mt-8 grid list-none gap-5 p-0 md:grid-cols-3">
          {adTypes.map((group, index) => {
            const Icon = AD_TYPE_ICONS[index] || ShoppingCart;
            const tags = details.adTypeTags[group.title] || [];
            return (
              <li key={group.title} className="flex flex-col border border-white/10 bg-white/[0.03] p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[#F5EE30] text-black">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-glacial-bold text-sm text-white/60">{padCount(index + 1)}</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold uppercase leading-tight">{group.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-300">{group.text}</p>
                {tags.length ? (
                  <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white/80"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ol>
      </PageSection>

      {/* The numbers we report on, with an example report */}
      <PageSection labelledBy="amazon-numbers">
        <SectionIntro id="amazon-numbers" eyebrow="The Numbers" title="What We Report" accent="Every Week" />
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <dl className="m-0 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10">
            {details.metrics.map((metric) => (
              <div key={metric.term} className="bg-black p-5 sm:p-6">
                <dt className="font-suifak text-2xl leading-none text-[#F5EE30] sm:text-3xl">{metric.term}</dt>
                <dd className="m-0 mt-3 text-sm leading-6 text-white/70">{metric.formula}</dd>
              </div>
            ))}
          </dl>
          <WeeklyReportExample report={details.exampleReport} weeks={details.exampleWeeks} />
        </div>
        <div className="mt-8 flex flex-col gap-4 border border-[#F5EE30]/40 bg-[#F5EE30]/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="m-0 text-base leading-7 text-white">
            <span className="font-bold text-[#F5EE30]">Free tool:</span> work out your break-even and target ACoS.
          </p>
          <ButtonLink href={ACOS_CALCULATOR.path} variant="secondary" arrow>
            Open the ACoS calculator
          </ButtonLink>
        </div>
      </PageSection>

      {/* How it works: four steps, a line each */}
      <PageSection labelledBy="amazon-process">
        <SectionIntro id="amazon-process" eyebrow="How It Works" title="From Audit" accent="To Growth" />
        <ol className="m-0 mt-10 grid list-none gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {service.process.map((step, index) => (
            <li key={step.title} className="border-t-2 border-[#F5EE30] pt-6">
              <p className="m-0 font-suifak text-5xl leading-none text-[#F5EE30]">{padCount(index + 1)}</p>
              <h3 className="mt-4 text-2xl font-bold uppercase leading-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-300">{step.description}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      <PublishedResults service={service} />

      {/* Price, what every plan includes, and who it's for */}
      <PageSection labelledBy="amazon-pricing">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>What It Costs</Eyebrow>
            <h2
              id="amazon-pricing"
              className="mt-5 font-suifak text-5xl uppercase leading-none text-balance text-[#F5EE30] sm:text-6xl"
            >
              {service.pricing.from ? `From ${service.pricing.from}` : "Custom quote"}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-gray-300 sm:text-lg">
              Ad spend is paid to Amazon, separate from our fee.
            </p>
            <div className="mt-7">
              <ButtonLink href={contactHref} arrow>
                {service.ctaLabel}
              </ButtonLink>
            </div>
          </div>
          <div className="border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <h3 className="m-0 text-xl font-bold uppercase">Every plan includes</h3>
            <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0">
              {[...service.expectations, "Reply within 24 hours"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-7 text-gray-300">
                  <Check className="mt-1.5 h-4 w-4 shrink-0 text-[#F5EE30]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="m-0 mt-8 text-xs font-bold uppercase tracking-[0.16em] text-white/60">Built for</h3>
            <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
              {service.audience.map((item) => (
                <li key={item.title} className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-white">
                  {item.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageSection>

      <PageSection labelledBy="amazon-faqs">
        <SectionIntro id="amazon-faqs" eyebrow="Common Questions" title="Amazon Ads," accent="Answered" />
        <FaqList items={service.faqs} />
      </PageSection>

      <PageSection labelledBy="amazon-related">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Related Services</Eyebrow>
            <h2 id="amazon-related" className="mt-5 text-3xl font-bold uppercase leading-none sm:text-4xl">
              Works Well With
            </h2>
          </div>
          <LinkList items={service.relatedLinks.map((link) => ({ href: link.href, title: link.title, note: link.description }))} />
        </div>
      </PageSection>

      <CtaBand
        title={service.closing.title}
        accent={service.closing.accent}
        text={service.closing.text}
        primaryLabel={service.ctaLabel}
        primaryHref={contactHref}
        whatsappPath={service.path}
      />
    </main>
  );
}

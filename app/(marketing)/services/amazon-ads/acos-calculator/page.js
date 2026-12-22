import AcosCalculator from "@/components/marketing/tools/AcosCalculator";
import CtaBand from "@/components/marketing/ui/CtaBand";
import FaqList, { getFaqJsonLd } from "@/components/marketing/ui/FaqList";
import { Breadcrumbs } from "@/components/marketing/ui/PageHero";
import { Section } from "@/components/marketing/story/blocks";
import { getMarketingContactHref } from "@/lib/marketing-contact";
import {
  MARKETING_SITE_URL,
  buildMarketingMetadata,
  getMarketingBreadcrumbJsonLd,
  serializeMarketingJsonLd,
} from "@/lib/marketing-seo";
import { ACOS_CALCULATOR } from "@/lib/marketing-tools";

// A free tool for Amazon sellers, linked from the Amazon ads page and the
// footer. The maths is in lib/amazon-acos.ts, the words in lib/marketing-tools.ts.
const tool = ACOS_CALCULATOR;

export const metadata = buildMarketingMetadata({
  title: tool.metaTitle,
  description: tool.metaDescription,
  path: tool.path,
  image: "/og-image?title=Amazon%20ACoS%20Calculator",
  keywords: [
    "Amazon ACoS calculator",
    "break-even ACoS calculator",
    "target ACoS calculator",
    "Amazon ROAS calculator",
    "TACoS calculator",
    "Amazon PPC calculator India",
  ],
});

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: `${MARKETING_SITE_URL}${tool.path}`,
    description: tool.metaDescription,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    provider: { "@id": `${MARKETING_SITE_URL}/#organization` },
  },
  getMarketingBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Amazon Ads", path: "/services/amazon-ads" },
    { name: "ACoS Calculator", path: tool.path },
  ]),
  getFaqJsonLd(tool.faqs),
];

export default function AcosCalculatorPage() {
  const contactHref = getMarketingContactHref({ service: "amazon-ads" });

  return (
    <main className="bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeMarketingJsonLd(structuredData) }} />

      <section className="px-[var(--site-gutter)] pb-12 pt-8 sm:pb-14 sm:pt-10 lg:pb-16">
        <div className="mx-auto max-w-[var(--site-content)]">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: "Amazon Ads", href: "/services/amazon-ads" },
              { name: "ACoS Calculator" },
            ]}
          />
          <h1 className="m-0 mt-2 font-suifak uppercase leading-[0.9] text-[clamp(2.2rem,4.8vw,4rem)]">{tool.name}</h1>
          <p className="m-0 mt-4 max-w-2xl text-lg leading-8 text-gray-300">{tool.intro}</p>
          <p className="m-0 mt-2 text-sm text-white/60">By Digital Corvids, Jaipur and Bengaluru.</p>
          <div className="mt-8">
            <AcosCalculator />
          </div>
        </div>
      </section>

      <Section id="acos-working" title="How to calculate ACoS on Amazon">
        <ol className="m-0 list-none p-0">
          {tool.working.map((line) => (
            <li key={line} className="border-b border-white/10 py-4 text-lg leading-8 text-gray-300 first:pt-0 last:border-b-0">
              {line}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="acos-faqs" title="ACoS questions sellers ask">
        <FaqList items={tool.faqs} />
      </Section>

      <CtaBand
        eyebrow={null}
        title={tool.closing.title}
        accent={tool.closing.accent}
        text={tool.closing.text}
        primaryLabel="Get a free Amazon ads audit"
        primaryHref={contactHref}
        whatsappPath={tool.path}
      />
    </main>
  );
}

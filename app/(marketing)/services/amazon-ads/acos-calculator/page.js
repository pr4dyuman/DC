import AcosCalculator from "@/components/marketing/tools/AcosCalculator";
import CtaBand from "@/components/marketing/ui/CtaBand";
import FaqList, { getFaqJsonLd } from "@/components/marketing/ui/FaqList";
import { Breadcrumbs } from "@/components/marketing/ui/PageHero";
import { PageSection, SectionIntro } from "@/components/marketing/ui/PageSection";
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

const FORMULAS = [
  { name: "Break-even ACoS", formula: "(Price − cost) ÷ price" },
  { name: "ACoS", formula: "Ad spend ÷ ad sales" },
  { name: "ROAS", formula: "Ad sales ÷ ad spend" },
  { name: "TACoS", formula: "Ad spend ÷ total sales" },
];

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

      <section className="border-b border-white/10 px-[var(--site-gutter)] pb-12 pt-8 sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12">
        <div className="mx-auto max-w-[var(--site-content)]">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: "Amazon Ads", href: "/services/amazon-ads" },
              { name: "ACoS Calculator" },
            ]}
          />
          <p className="m-0 inline-flex rounded-full border border-[#F5EE30]/40 bg-[#F5EE30]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F5EE30]">
            Free tool
          </p>
          <h1 className="mt-6 font-suifak uppercase leading-[0.9] text-[clamp(2.6rem,6vw,5.2rem)]">{tool.name}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-300">
            Find the ACoS where your ads stop making money, and the one that keeps your profit.
          </p>
          <div className="mt-10">
            <AcosCalculator />
          </div>
        </div>
      </section>

      <PageSection labelledBy="acos-formulas" bordered={false}>
        <SectionIntro id="acos-formulas" eyebrow="The Maths" title="Four Formulas," accent="One Page" />
        <dl className="m-0 mt-8 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-4">
          {FORMULAS.map((item) => (
            <div key={item.name} className="flex flex-col-reverse justify-end gap-3 bg-black p-5 sm:p-6">
              <dt className="text-sm leading-6 text-white/70">{item.formula}</dt>
              <dd className="m-0 font-suifak text-2xl leading-none text-[#F5EE30] sm:text-3xl">{item.name}</dd>
            </div>
          ))}
        </dl>
      </PageSection>

      <PageSection labelledBy="acos-faqs">
        <SectionIntro id="acos-faqs" eyebrow="Common Questions" title="ACoS," accent="Answered" />
        <FaqList items={tool.faqs} />
      </PageSection>

      <CtaBand
        title="Want a lower"
        accent="ACoS?"
        text="Send us your store or product link. We will audit your Amazon ads for free and show where the budget leaks."
        primaryLabel="Get a free Amazon ads audit"
        primaryHref={contactHref}
        whatsappPath={tool.path}
      />
    </main>
  );
}

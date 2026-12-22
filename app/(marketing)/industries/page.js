import Link from "next/link";

import ServiceRows from "@/components/marketing/services/ServiceRows";
import ButtonLink from "@/components/marketing/ui/ButtonLink";
import CtaBand from "@/components/marketing/ui/CtaBand";
import PageHero from "@/components/marketing/ui/PageHero";
import { PageSection, SectionIntro } from "@/components/marketing/ui/PageSection";
import { getMarketingContactHref } from "@/lib/marketing-contact";
import { MARKETING_INDUSTRIES_PARENT, MARKETING_INDUSTRY_PAGES } from "@/lib/marketing-landing-pages";
import {
  buildMarketingMetadata,
  getMarketingBreadcrumbJsonLd,
  marketingAbsoluteUrl,
  serializeMarketingJsonLd,
} from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Digital Marketing by Industry in Jaipur & Bengaluru",
  description:
    "Marketing planned for your industry: D2C and ecommerce, skincare and beauty, fashion, jewellery, clinics and hotels, from Jaipur and Bengaluru.",
  path: MARKETING_INDUSTRIES_PARENT.path,
  image: "/og-image?title=Digital%20Marketing%20by%20Industry%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "D2C marketing agency Jaipur",
    "skincare brand marketing Bengaluru",
    "fashion brand marketing Jaipur",
    "jewellery website development Jaipur",
    "clinic website design in Jaipur",
    "hotel SEO Jaipur",
    "industry digital marketing Jaipur",
    "industry digital marketing Bengaluru",
  ],
});

const structuredData = [
  getMarketingBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    MARKETING_INDUSTRIES_PARENT,
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Industries Digital Corvids works with",
    itemListElement: MARKETING_INDUSTRY_PAGES.map((page, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: page.seo.name,
      url: marketingAbsoluteUrl(page.path),
    })),
  },
];

const linkClass =
  "font-glacial-bold text-[#F5EE30] underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EE30]";

// /industries: the industry pages in lib/marketing-landing-pages, in the
// same rows as /services.
export default function Industries() {
  return (
    <main className="bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeMarketingJsonLd(structuredData) }}
      />

      <PageHero
        breadcrumbs={[{ name: "Home", href: "/" }, { name: MARKETING_INDUSTRIES_PARENT.name }]}
        eyebrow="Who We Work With"
        title="Industries"
        intro={
          <p className="m-0">
            Every industry finds its customers differently. A D2C brand sells through Amazon and Meta ads, a jeweller
            through photos and Instagram, and a clinic through Google Maps. These pages show how we plan marketing for
            each one.
          </p>
        }
        actions={
          <>
            <ButtonLink href={getMarketingContactHref({ intent: "plan" })} arrow>
              Get a free marketing plan
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              See all services
            </ButtonLink>
          </>
        }
        checklist={["Plans built for your industry", "One team for every channel", "Honest, measured reporting", "Reply within 24\u00a0hours"]}
      />

      <PageSection labelledBy="industries-list" bordered={false}>
        <SectionIntro id="industries-list" eyebrow="Industries" title="Built Around" accent="Your Customers">
          Not listed here? Our clients so far include food, furniture, interiors, photography and FMCG businesses. Ask for
          a free plan and we will suggest where to start.
        </SectionIntro>
        <ServiceRows pages={MARKETING_INDUSTRY_PAGES} />

        <p className="mx-auto mb-0 mt-12 max-w-2xl text-center text-base leading-relaxed text-gray-400">
          Want to launch quickly on a smaller budget? Our{" "}
          <Link href="/templates" prefetch={false} className={linkClass}>
            website templates
          </Link>{" "}
          include designs for a dental clinic and a restaurant, and you can try each one live.
        </p>
      </PageSection>

      <CtaBand
        title="Tell us about"
        accent="your business"
        // Braces, so the non-breaking space is read as a space and not shown as text.
        text={"Share what you sell and who your customers are. We usually reply within 24\u00a0hours with questions and a free plan."}
        primaryLabel="Get a free marketing plan"
        primaryHref={getMarketingContactHref({ intent: "plan" })}
        whatsappPath={MARKETING_INDUSTRIES_PARENT.path}
      />
    </main>
  );
}

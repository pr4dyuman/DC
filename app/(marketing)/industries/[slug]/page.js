import { notFound } from "next/navigation";

import ServicePage from "@/components/marketing/services/ServicePage";
import {
  MARKETING_INDUSTRY_PAGES,
  getMarketingIndustryPage,
  getMarketingLandingPageMetadata,
} from "@/lib/marketing-landing-pages";

// /industries/<slug>: content is in lib/marketing-landing-pages/<slug>.ts, in
// the same layout as the service pages.
export const dynamicParams = false;

export function generateStaticParams() {
  return MARKETING_INDUSTRY_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getMarketingIndustryPage(slug);
  return page ? getMarketingLandingPageMetadata(page) : {};
}

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const page = getMarketingIndustryPage(slug);
  if (!page) {
    notFound();
  }

  return <ServicePage service={page} />;
}

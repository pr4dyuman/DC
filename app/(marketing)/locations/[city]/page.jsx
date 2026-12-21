import { notFound } from "next/navigation";

import CityPage from "@/components/marketing/CityPage";
import { MARKETING_CITY_PAGES, getMarketingCityPage } from "@/lib/marketing-cities";
import { buildMarketingMetadata } from "@/lib/marketing-seo";

// /locations/<city>: one page per office. Content: lib/marketing-cities.ts.
export const dynamicParams = false;

export function generateStaticParams() {
  return MARKETING_CITY_PAGES.map((page) => ({ city: page.id }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const page = getMarketingCityPage(city);
  if (!page) return {};
  return buildMarketingMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.path,
    image: `/og-image?title=${encodeURIComponent(`Digital Marketing Agency in ${page.city}`)}`,
    keywords: page.keywords,
  });
}

export default async function LocationPage({ params }) {
  const { city } = await params;
  const page = getMarketingCityPage(city);
  if (!page) {
    notFound();
  }

  return <CityPage page={page} />;
}

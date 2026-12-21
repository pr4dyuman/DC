import AmazonAdsPage from "@/components/marketing/services/AmazonAdsPage";
import { getMarketingServicePage } from "@/lib/marketing-service-pages";

// Our strongest service gets its own design (AmazonAdsPage.jsx). The content
// is in lib/marketing-service-pages/amazon-ads.ts. Metadata is in ./layout.js.
const service = getMarketingServicePage("amazon-ads");

export default function AmazonAdsServices() {
  return <AmazonAdsPage service={service} />;
}

import ServicePage from "@/components/marketing/services/ServicePage";
import { getMarketingServicePage } from "@/lib/marketing-service-pages";

// The page's content is in lib/marketing-service-pages/performance-marketing.ts;
// every service page shares the ServicePage layout. Metadata is in ./layout.js.
// The old /services/ppc address redirects here (next.config.ts).
const service = getMarketingServicePage("performance-marketing");

export default function PerformanceMarketingServices() {
  return <ServicePage service={service} />;
}

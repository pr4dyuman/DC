import ServicePage from "@/components/marketing/services/ServicePage";
import { MARKETING_AI_SEO_PAGE } from "@/lib/marketing-landing-pages";

// The page's content is in lib/marketing-landing-pages/ai-seo.ts; it shares
// the ServicePage layout with the six core services. Metadata is in ./layout.js.
export default function AiSeoServices() {
  return <ServicePage service={MARKETING_AI_SEO_PAGE} />;
}

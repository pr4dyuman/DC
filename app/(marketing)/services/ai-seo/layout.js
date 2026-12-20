import { MARKETING_AI_SEO_PAGE, getMarketingLandingPageMetadata } from "@/lib/marketing-landing-pages";

export const metadata = getMarketingLandingPageMetadata(MARKETING_AI_SEO_PAGE);

export default function AiSeoLayout({ children }) {
  return children;
}

import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Performance Marketing Agency in Jaipur | Digital Corvids",
  description:
    "Amazon, Meta and Google ads run from Jaipur for sales and leads: one budget across channels, weekly optimisation, and reports on ROAS, ACoS and cost per lead.",
  path: "/services/performance-marketing",
  image: "/og-image?title=Performance%20Marketing%20in%20Jaipur",
  keywords: [
    "performance marketing agency in Jaipur",
    "Google Ads agency in Jaipur",
    "PPC company in Jaipur",
    "Meta ads agency Jaipur",
    "Amazon ads agency Jaipur",
  ],
});

export default function PerformanceMarketingLayout({ children }) {
  return children;
}

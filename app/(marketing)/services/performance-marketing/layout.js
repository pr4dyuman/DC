import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Performance Marketing Agency in Jaipur & Bengaluru",
  description:
    "Amazon, Meta and Google ads for sales and leads, run from Jaipur and Bengaluru: one budget across channels, weekly optimisation, and ROAS and ACoS reports.",
  path: "/services/performance-marketing",
  image: "/og-image?title=Performance%20Marketing%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "performance marketing agency in Jaipur",
    "performance marketing agency in Bengaluru",
    "Google Ads agency in Jaipur",
    "Google Ads agency Bangalore",
    "PPC company in Jaipur",
    "Meta ads agency Jaipur",
    "Amazon ads agency Jaipur",
  ],
});

export default function PerformanceMarketingLayout({ children }) {
  return children;
}

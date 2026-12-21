import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Performance Marketing, PPC & Google Ads | Jaipur & Bangalore",
  description:
    "Performance marketing agency in Jaipur and Bengaluru for PPC, Google Ads, Meta and Amazon. One budget, checked every week, so you know what a sale costs.",
  path: "/services/performance-marketing",
  image: "/og-image?title=Performance%20Marketing%20%26%20PPC%20Agency%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "performance marketing agency in Jaipur",
    "PPC agency in Jaipur",
    "PPC company in Jaipur",
    "Google Ads agency in Jaipur",
    "performance marketing agency in Bangalore",
    "Google Ads agency in Bangalore",
    "performance marketing agency in HSR Layout",
    "D2C performance marketing agency",
  ],
});

export default function PerformanceMarketingLayout({ children }) {
  return children;
}

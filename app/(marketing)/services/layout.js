import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Digital Marketing Services in Jaipur & Bengaluru",
  description:
    "Amazon, Meta and Google ads, SEO, social media, websites, video and influencer marketing from one team in Jaipur and Bengaluru. Start with a free plan.",
  path: "/services",
  image: "/og-image?title=Digital%20Marketing%20Services%20in%20Jaipur%20%26%20Bengaluru",
  keywords: ["digital marketing services in Jaipur", "digital marketing services in Bengaluru", "performance marketing agency Jaipur", "Amazon ads agency Jaipur", "Meta ads agency Jaipur", "SEO services Jaipur", "Google Ads agency Jaipur", "social media marketing Jaipur", "website development Jaipur"],
});

export default function ServicesLayout({ children }) {
  return children;
}

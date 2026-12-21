import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "About Digital Corvids | Marketing Team in Jaipur & Bengaluru",
  description:
    "Meet Digital Corvids, a digital marketing team in Jaipur and Bengaluru helping brands grow through ads, SEO, social content, websites, video and strategy.",
  path: "/about",
  keywords: ["Digital Corvids about", "digital marketing team Jaipur", "digital marketing team Bengaluru", "marketing agency Jaipur", "marketing agency Bengaluru"],
});

export default function AboutLayout({ children }) {
  return children;
}

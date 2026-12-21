import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Meta Ads Agency in Jaipur & Bengaluru | Facebook Ads",
  description:
    "Facebook and Instagram ads from Jaipur and Bengaluru: audiences, Reels and carousel creatives, lead and sales campaigns, Pixel tracking and weekly ROAS reports.",
  path: "/services/meta-ads",
  image: "/og-image?title=Meta%20Ads%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "Meta ads agency in Jaipur",
    "Meta ads agency in Bengaluru",
    "Facebook ads agency Jaipur",
    "Facebook ads agency Bangalore",
    "Instagram ads agency Jaipur",
    "Facebook marketing company Jaipur",
  ],
});

export default function MetaAdsLayout({ children }) {
  return children;
}

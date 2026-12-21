import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Meta Ads Agency in Jaipur | Facebook Ads | Digital Corvids",
  description:
    "Facebook and Instagram ads from Jaipur: audiences, Reels and carousel creatives, lead and sales campaigns, Pixel tracking and weekly reports on sales and ROAS.",
  path: "/services/meta-ads",
  image: "/og-image?title=Meta%20Ads%20in%20Jaipur",
  keywords: [
    "Meta ads agency in Jaipur",
    "Facebook ads agency Jaipur",
    "Instagram ads agency Jaipur",
    "Facebook marketing company Jaipur",
  ],
});

export default function MetaAdsLayout({ children }) {
  return children;
}

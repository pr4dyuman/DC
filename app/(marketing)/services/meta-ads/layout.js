import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Meta Ads Agency in Jaipur & Bangalore | Facebook Ads",
  description:
    "Meta ads agency in Jaipur and Bengaluru. We make your Facebook and Instagram ads, run them and show what each order or lead cost, every week.",
  path: "/services/meta-ads",
  image: "/og-image?title=Meta%20Ads%20Agency%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "Meta ads agency in Jaipur",
    "Facebook ads agency in Jaipur",
    "Instagram ads agency in Jaipur",
    "Facebook marketing company in Jaipur",
    "Meta ads agency in Bangalore",
    "Facebook ads agency in Bangalore",
    "Meta ads agency in HSR Layout",
    "click to WhatsApp ads agency in Jaipur",
  ],
});

export default function MetaAdsLayout({ children }) {
  return children;
}

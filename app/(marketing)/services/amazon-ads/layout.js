import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Amazon Ads Agency in Jaipur & Bengaluru | Amazon PPC",
  description:
    "Amazon Sponsored Products, Brands and Display ads from Jaipur and Bengaluru, with weekly ACoS and sales reports. A client's product hit #1 Best Seller.",
  path: "/services/amazon-ads",
  image: "/og-image?title=Amazon%20Ads%20Agency%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "Amazon ads agency in Jaipur",
    "Amazon ads agency in Bengaluru",
    "Amazon PPC agency Bangalore",
    "Amazon PPC agency India",
    "Amazon PPC management",
    "Amazon advertising agency",
    "Amazon sponsored ads management",
  ],
});

export default function AmazonAdsLayout({ children }) {
  return children;
}

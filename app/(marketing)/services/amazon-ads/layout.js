import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Amazon Ads Agency in Jaipur | Amazon PPC | Digital Corvids",
  description:
    "Amazon Sponsored Products, Brands and Display ads managed from Jaipur, with weekly ACoS and sales reports. A client's product reached #1 Best Seller.",
  path: "/services/amazon-ads",
  image: "/og-image?title=Amazon%20Ads%20Agency%20in%20Jaipur",
  keywords: [
    "Amazon ads agency in Jaipur",
    "Amazon PPC agency India",
    "Amazon PPC management",
    "Amazon advertising agency",
    "Amazon sponsored ads management",
  ],
});

export default function AmazonAdsLayout({ children }) {
  return children;
}

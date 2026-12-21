import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Amazon Ads Agency in Jaipur & Bangalore | Amazon PPC",
  description:
    "Amazon ads agency in Jaipur and Bengaluru: Sponsored Products, Brands and display ads. From ₹49,999 a month. A client's product reached #1 Best Seller.",
  path: "/services/amazon-ads",
  image: "/og-image?title=Amazon%20Ads%20Agency%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "Amazon ads agency in Jaipur",
    "Amazon PPC agency in Bangalore",
    "Amazon ads agency in Bangalore",
    "Amazon advertising agency in Jaipur",
    "Amazon PPC agency in India",
    "Amazon PPC management services",
    "Amazon ads agency for D2C brands",
  ],
});

export default function AmazonAdsLayout({ children }) {
  return children;
}

import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Influencer Marketing Agency in Jaipur & Bengaluru",
  description:
    "Influencer marketing in Jaipur and Bengaluru: creator discovery and vetting, campaign briefs, content and paid amplification, tracking reach, sales and ROI.",
  path: "/services/influencer-marketing",
  image: "/og-image?title=Influencer%20Marketing%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "influencer marketing agency in Jaipur",
    "influencer marketing agency in Bengaluru",
    "Jaipur influencers for brand promotion",
    "Bangalore influencers for brand promotion",
    "micro influencer marketing India",
    "creator campaigns",
  ],
});

export default function InfluencerMarketingLayout({ children }) {
  return children;
}

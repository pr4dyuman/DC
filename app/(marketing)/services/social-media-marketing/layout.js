import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Social Media Marketing Agency in Jaipur & Bengaluru",
  description:
    "Social media marketing in Jaipur and Bengaluru for Instagram, Facebook, LinkedIn and Pinterest: content and reels, paid social ads and monthly analytics.",
  path: "/services/social-media-marketing",
  image: "/og-image?title=Social%20Media%20Marketing%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "social media marketing agency in Jaipur",
    "social media marketing agency in Bengaluru",
    "Instagram marketing agency Jaipur",
    "Instagram marketing agency Bangalore",
    "social media marketing company Jaipur",
    "social media management Jaipur",
  ],
});

export default function SocialMediaMarketingLayout({ children }) {
  return children;
}

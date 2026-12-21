import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Video Production & Ad Films in Jaipur and Bengaluru",
  description:
    "Video production and ad films in Jaipur and Bengaluru: concept, scripting, shoots, editing and distribution for ads, reels, YouTube and brand stories.",
  path: "/services/video-production-ad",
  image: "/og-image?title=Video%20Production%20%26%20Ad%20Films%20in%20Jaipur%20and%20Bengaluru",
  keywords: [
    "video production company in Jaipur",
    "video production company in Bengaluru",
    "ad film production house in Jaipur",
    "ad film makers in Bangalore",
    "corporate video production Jaipur",
    "reels production Jaipur",
  ],
});

export default function VideoProductionLayout({ children }) {
  return children;
}

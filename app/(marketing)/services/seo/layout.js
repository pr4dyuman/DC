import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "SEO Company in Jaipur & Bengaluru | Local SEO Services",
  description:
    "SEO services in Jaipur and Bengaluru: technical SEO, keyword research, content, local SEO and Google Business Profile, with monthly ranking and lead reports.",
  path: "/services/seo",
  image: "/og-image?title=SEO%20Services%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "SEO company in Jaipur",
    "SEO services in Jaipur",
    "SEO company in Bengaluru",
    "SEO services in Bangalore",
    "local SEO services Jaipur",
    "Google Business Profile optimization Jaipur",
    "technical SEO",
  ],
});

export default function SeoLayout({ children }) {
  return children;
}

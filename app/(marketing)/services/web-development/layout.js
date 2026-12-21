import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Website Development Company in Jaipur & Bengaluru",
  description:
    "Website development in Jaipur and Bengaluru: fast, mobile-friendly business websites, online stores and web apps, with UX design and technical SEO built in.",
  path: "/services/web-development",
  image: "/og-image?title=Website%20Development%20in%20Jaipur%20%26%20Bengaluru",
  keywords: [
    "website development company in Jaipur",
    "website development company in Bengaluru",
    "website designing company in Jaipur",
    "web development Bangalore",
    "Shopify website development Jaipur",
    "ecommerce website development Jaipur",
  ],
});

export default function WebDevelopmentLayout({ children }) {
  return children;
}

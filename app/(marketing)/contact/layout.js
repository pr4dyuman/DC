import { buildMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = buildMarketingMetadata({
  title: "Contact Digital Corvids | Digital Marketing Agency in Jaipur",
  description:
    "Contact Digital Corvids in C Scheme, Jaipur or HSR Layout, Bengaluru. Call +91-8003177679 or WhatsApp us about SEO, ads, social media, websites or video.",
  path: "/contact",
  keywords: [
    "contact Digital Corvids",
    "digital marketing agency in C Scheme Jaipur",
    "digital marketing agency in HSR Layout Bengaluru",
    "digital marketing agency Jaipur contact",
    "Digital Corvids phone number",
  ],
});

export default function ContactLayout({ children }) {
  return children;
}

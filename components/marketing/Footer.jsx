import { Instagram, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MARKETING_AI_SEO_PAGE, MARKETING_INDUSTRY_PAGES } from "@/lib/marketing-landing-pages";
import { MARKETING_TOOLS } from "@/lib/marketing-tools";
import {
  MARKETING_EMAIL,
  MARKETING_HOURS,
  MARKETING_OFFICES,
  MARKETING_PHONE,
  MARKETING_PHONE_ALT,
  MARKETING_PHONE_ALT_E164,
  MARKETING_PHONE_E164,
  formatMarketingAddress,
} from "@/lib/marketing-seo";
import NewsletterForm from "./NewsletterForm";
import CookieSettingsButton from "./CookieSettingsButton";

// Every page links to the services, the industry pages and the company pages
// from here.
const footerServices = [
  { label: "Performance Marketing", href: "/services/performance-marketing" },
  { label: "Amazon Ads", href: "/services/amazon-ads" },
  { label: "Meta Ads", href: "/services/meta-ads" },
  { label: "SEO Services", href: "/services/seo" },
  { label: MARKETING_AI_SEO_PAGE.navLabel, href: MARKETING_AI_SEO_PAGE.path },
  { label: "Social Media Marketing", href: "/services/social-media-marketing" },
  { label: "Influencer Marketing", href: "/services/influencer-marketing" },
  { label: "Website Development", href: "/services/web-development" },
  { label: "Video Production", href: "/services/video-production-ad" },
];

const footerIndustries = MARKETING_INDUSTRY_PAGES.map((page) => ({ label: page.navLabel, href: page.path }));

const footerTools = MARKETING_TOOLS.map((tool) => ({ label: tool.navLabel, href: tool.path }));

const footerCompany = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const footerLinkClass =
  "font-bold uppercase tracking-widest text-white transition-colors hover:text-gray-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4E647]";

const footerContactLinkClass =
  "hover:text-white transition-colors block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4E647]";

export default function Footer() {
  return (
    <footer className="relative bg-black text-white w-full border-t-[5px] border-white/30 ">
      {/* Decorative Wing Image */}
      <div className="absolute pointer-events-none z-0 
        -bottom-20 right-0 w-full h-[120%] opacity-15
        lg:-top-32 lg:bottom-auto lg:right-0 lg:w-[45%] lg:h-[140%] lg:opacity-20">
        <Image
          src="/footer.svg"
          alt="Digital Corvids brand wing illustration"
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-contain object-bottom lg:object-right-top"
          priority={false}
        />
      </div>

      {/* Footer Content (extra bottom padding keeps the last row clear of the
          floating WhatsApp button) */}
      <div className="relative z-10 mx-auto w-full max-w-[var(--site-frame)] px-[var(--site-gutter)] pt-16 pb-24">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
          {/* Left: Branding & Socials */}
          <div className="flex flex-col max-w-md">
            <h2 className="text-5xl md:text-6xl font-suifak mb-4 text-white">Digital Corvids</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-glacial">
              A digital marketing agency in Jaipur and Bengaluru specialising in SEO, social media, content, ads, websites and video,
              helping brands grow through smart, creative strategy.
            </p>

            {/* Divider Line */}
            <div className="w-full h-px bg-gray-700 mb-6"></div>

            {/* Social Icons */}
            <div className="flex gap-6">
              <a href="https://www.instagram.com/digitalcorvids?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" aria-label="Digital Corvids on Instagram" className="text-white hover:text-gray-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4E647]"><Instagram size={24} aria-hidden="true" /></a>
              <a href="https://wa.me/918003177679" target="_blank" rel="noopener noreferrer" aria-label="Chat with Digital Corvids on WhatsApp" className="text-white hover:text-gray-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4E647]">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/digital-corvids-681389306" target="_blank" rel="noopener noreferrer" aria-label="Digital Corvids on LinkedIn" className="text-white hover:text-gray-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4E647]"><Linkedin size={24} aria-hidden="true" /></a>
            </div>
          </div>

          {/* Center: the services and the company pages */}
          <nav aria-label="Footer" className="mt-4 grid grid-cols-2 gap-x-12 gap-y-8 font-glacial text-sm sm:gap-x-16 lg:mt-12">
            <div>
              <p className="m-0 mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#F5EE30]">Services</p>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {footerServices.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} prefetch={false} className={footerLinkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-8">
              <div>
                <p className="m-0 mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#F5EE30]">Company</p>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {footerCompany.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} prefetch={false} className={footerLinkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="m-0 mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#F5EE30]">
                  <Link href="/industries" prefetch={false} className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4E647]">
                    Industries
                  </Link>
                </p>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {footerIndustries.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} prefetch={false} className={footerLinkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="m-0 mb-4 mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#F5EE30]">Free tools</p>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {footerTools.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} prefetch={false} className={footerLinkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>

          {/* Right: Newsletter & Contact */}
          <div className="flex flex-col w-full max-w-sm mt-4 lg:mt-12">
            {/* Email Input Form */}
            <NewsletterForm />

            {/* Contact Info */}
            <address className="text-gray-400 text-sm font-glacial not-italic space-y-1">
              <a href={`tel:${MARKETING_PHONE_E164}`} className={footerContactLinkClass}>
                Mob No. - {MARKETING_PHONE}
              </a>
              <a href={`tel:${MARKETING_PHONE_ALT_E164}`} className={footerContactLinkClass}>
                Alt. No. - {MARKETING_PHONE_ALT}
              </a>
              <a href={`mailto:${MARKETING_EMAIL}`} className={footerContactLinkClass}>
                Email - {MARKETING_EMAIL}
              </a>
              <p className="m-0">{MARKETING_HOURS.shortLabel}</p>
              {MARKETING_OFFICES.map((office) => (
                <p key={office.id} className="m-0 pt-2">
                  <Link href={`/locations/${office.id}`} prefetch={false} className="font-bold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#F5EE30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4E647]">
                    {office.city}:
                  </Link>{" "}
                  {formatMarketingAddress(office.address)}
                </p>
              ))}
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 font-glacial text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Digital Corvids. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href="/privacy"
              prefetch={false}
              className="hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4E647]"
            >
              Privacy &amp; Cookies
            </Link>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}

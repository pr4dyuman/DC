import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import { getFaqJsonLd } from "@/components/marketing/ui/FaqList";
import {
  getMarketingBreadcrumbJsonLd,
  getMarketingServiceJsonLd,
} from "@/lib/marketing-seo";

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EE30]";

// A compact list of links, one row each (related services, blog guides).
export function LinkList({ items }) {
  return (
    <ul className="m-0 mt-6 list-none border-t border-white/10 p-0">
      {items.map((item) => {
        const external = item.href.startsWith("http");
        const content = (
          <>
            <span>
              {item.eyebrow ? (
                <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5EE30]">{item.eyebrow}</span>
              ) : null}
              <span className="mt-1 block font-bold uppercase leading-snug text-white transition-colors group-hover:text-[#F5EE30]">
                {item.title}
              </span>
              {item.note ? <span className="mt-1 block text-sm leading-6 text-gray-400">{item.note}</span> : null}
              {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </span>
            {external ? (
              <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[#F5EE30]" aria-hidden="true" />
            ) : (
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#F5EE30] transition-transform group-hover:translate-x-1" aria-hidden="true" />
            )}
          </>
        );
        const className = `group flex items-start justify-between gap-4 py-4 ${focusRing}`;

        return (
          <li key={item.href} className="border-b border-white/10">
            {external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                {content}
              </a>
            ) : (
              <Link href={item.href} prefetch={false} className={className}>
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export const SERVICES_PARENT = { name: "Services", path: "/services" };

// Service, breadcrumb and FAQ data for search engines. Also used by the
// Amazon Ads page, which has its own layout.
export function getServicePageStructuredData(service, parent = SERVICES_PARENT) {
  return [
    getMarketingServiceJsonLd({
      name: service.seo.name,
      description: service.seo.description,
      path: service.path,
      serviceType: service.seo.serviceType,
    }),
    getMarketingBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      parent,
      { name: service.seo.breadcrumbName, path: service.path },
    ]),
    getFaqJsonLd(service.faqs),
  ];
}

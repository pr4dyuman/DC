import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { MARKETING_AI_SEO_PAGE, MARKETING_INDUSTRY_PAGES } from "@/lib/marketing-landing-pages";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5EE30]";

const ITEMS = [
  { page: MARKETING_AI_SEO_PAGE, label: "Service" },
  ...MARKETING_INDUSTRY_PAGES.map((page) => ({ page, label: "Industry" })),
];

// Links to the specialist pages in lib/marketing-landing-pages (AI SEO and
// the industry pages), which sit beside the six core services.
// /services shows them as cards. The title is the link and covers the card.
export default function SpecialistLinks({ headingLevel = "h3" }) {
  const Heading = headingLevel;

  return (
    <ul className="m-0 mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4">
      {ITEMS.map(({ page, label }) => {
        const [first, second] = page.cardTitle || page.titleParts;

        return (
          <li key={page.path} className="flex">
            <article className="group relative flex w-full flex-col justify-between gap-6 border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#F5EE30]/60 hover:bg-[#F5EE30]/[0.04]">
              <div>
                <p className="m-0 font-glacial-bold text-xs uppercase tracking-widest text-[#F5EE30]">{label}</p>
                <Heading className="mt-3 text-xl font-bold uppercase leading-snug">
                  <Link
                    href={page.path}
                    prefetch={false}
                    className={`text-white transition-colors after:absolute after:inset-0 group-hover:text-[#F5EE30] ${focusRing}`}
                  >
                    {first} {second}
                  </Link>
                </Heading>
                <p className="mt-3 text-sm leading-6 text-gray-400">{page.cardText}</p>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-2 font-glacial-bold text-sm uppercase tracking-widest text-white"
              >
                Explore {page.seo.breadcrumbName}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

// The homepage's one-line version, under the six service cards.
export function SpecialistLinkRow() {
  return (
    <div className="px-[var(--site-gutter)]">
      <div className="mx-auto flex max-w-[var(--site-content)] flex-col gap-4 border-b border-white/10 py-7 lg:flex-row lg:items-center lg:gap-10">
        <p className="m-0 shrink-0 font-glacial-bold text-xs uppercase tracking-[0.24em] text-white/60">Also ask us about</p>
        <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-3 p-0">
          {ITEMS.map(({ page }) => (
            <li key={page.path}>
              <Link
                href={page.path}
                prefetch={false}
                className={`group inline-flex min-h-6 items-center gap-2 font-glacial-bold text-sm uppercase tracking-widest text-white transition-colors hover:text-[#F5EE30] ${focusRing}`}
              >
                {page.navLabel}
                <ArrowRight className="h-4 w-4 text-[#F5EE30] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

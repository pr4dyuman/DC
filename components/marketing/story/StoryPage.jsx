import Link from "next/link";

import { LinkList, SERVICES_PARENT, focusRing, getServicePageStructuredData } from "@/components/marketing/services/shared";
import ButtonLink from "@/components/marketing/ui/ButtonLink";
import CtaBand from "@/components/marketing/ui/CtaBand";
import FaqList from "@/components/marketing/ui/FaqList";
import { Breadcrumbs } from "@/components/marketing/ui/PageHero";
import { getMarketingContactHref } from "@/lib/marketing-contact";
import { serializeMarketingJsonLd } from "@/lib/marketing-seo";
import { getServicePageContactService } from "@/lib/marketing-service-pages";

import { DataTable, Figures, Month, Problems, Rewrites, Section, Split, Work, Worked } from "./blocks";
import NumbersSentence from "./NumbersSentence";
import StoryVisualPanel from "./visuals";

// The layout for pages with their own story (lib/marketing-story.ts): a
// picture made for the topic, the numbers as a sentence, then sections in the
// page's own order. No card grids or repeated headings.

function Price({ service, text, headline, contactHref, tone }) {
  const yellow = tone === "yellow";
  return (
    <>
      <p className={`m-0 font-suifak text-5xl uppercase leading-none text-balance sm:text-6xl ${yellow ? "text-black" : "text-[#F5EE30]"}`}>
        {headline ?? (service.pricing.from ? `From ${service.pricing.from}` : "Custom quote")}
      </p>
      <p className={`m-0 mt-5 max-w-2xl text-base leading-7 sm:text-lg ${yellow ? "text-black/80" : "text-gray-300"}`}>{text}</p>
      <ul className={`m-0 mt-5 list-none p-0 text-base leading-7 ${yellow ? "text-black/80" : "text-gray-300"}`}>
        {service.expectations.map((item) => (
          <li key={item} className={`border-b py-2.5 last:border-b-0 ${yellow ? "border-black/20" : "border-white/10"}`}>
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <ButtonLink href={contactHref} variant={yellow ? "dark" : "primary"} arrow>
          {service.ctaLabel}
        </ButtonLink>
      </div>
    </>
  );
}

function Block({ block, service, contactHref, index }) {
  const id = `story-${index}-${block.type}`;
  const tone = block.tone;
  const wide = block.type === "table" || block.type === "work" || block.type === "split";

  let content = null;
  if (block.type === "problems") content = <Problems items={block.items} tone={tone} />;
  if (block.type === "month") content = <Month steps={block.steps} tone={tone} />;
  if (block.type === "table") content = <DataTable columns={block.columns} rows={block.rows} tone={tone} compact={block.compact} />;
  if (block.type === "split") content = <Split yes={block.yes} no={block.no} note={block.note} />;
  if (block.type === "figures") content = <Figures items={block.items} note={block.note} tone={tone} />;
  if (block.type === "rewrites") content = <Rewrites items={block.items} note={block.note} />;
  if (block.type === "worked") content = <Worked rows={block.rows} note={block.note} />;
  if (block.type === "work") content = <Work projects={block.projects} />;
  if (block.type === "price") content = <Price service={service} text={block.text} headline={block.headline} contactHref={contactHref} tone={tone} />;
  if (block.type === "faq") content = <FaqList items={service.faqs} />;
  if (block.type === "links") {
    content = (
      <LinkList
        items={[
          ...service.relatedLinks
            .filter((link) => link.href !== "/blog")
            .map((link) => ({ href: link.href, title: link.title, note: link.description })),
          ...service.relatedArticles.map((article) => ({ href: article.href, title: article.title, eyebrow: article.category })),
        ]}
      />
    );
  }

  return (
    <Section id={id} title={block.title} intro={block.intro} tone={tone} wide={wide}>
      {content}
    </Section>
  );
}

export default function StoryPage({ service }) {
  const { story } = service;
  const contactService = getServicePageContactService(service);
  const contactHref = getMarketingContactHref(contactService ? { service: contactService } : {});
  const parent = service.parent ?? SERVICES_PARENT;

  return (
    <main className="bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeMarketingJsonLd(getServicePageStructuredData(service, parent)) }}
      />

      <section className="px-[var(--site-gutter)] pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pt-12">
        <div className="mx-auto max-w-[var(--site-content)]">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: parent.name, href: parent.path },
              { name: service.seo.breadcrumbName },
            ]}
          />
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
            <div>
              <p className="m-0 text-sm font-bold uppercase tracking-[0.16em] text-[#F5EE30]">{story.kicker}</p>
              <h1 className="m-0 mt-4 font-suifak uppercase leading-[0.9]">
                <span className="block text-balance text-white text-[clamp(2.1rem,5.2vw,4.9rem)]">{service.titleParts[0]}</span>{" "}
                <span className="mt-2 block text-balance text-[#F5EE30] text-[clamp(1.5rem,3.2vw,3rem)]">
                  {service.titleParts[1]}
                </span>
              </h1>
              <p className="m-0 mt-6 max-w-xl text-lg leading-8 text-gray-300">{story.lede}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={contactHref} arrow>
                  {service.ctaLabel}
                </ButtonLink>
                <Link
                  href="/portfolio"
                  prefetch={false}
                  className={`inline-flex min-h-12 items-center justify-center text-sm font-bold uppercase tracking-[0.12em] text-white underline decoration-[#F5EE30] underline-offset-8 transition-colors hover:text-[#F5EE30] sm:px-4 ${focusRing}`}
                >
                  See our work
                </Link>
              </div>
            </div>
            <StoryVisualPanel visual={story.visual} />
          </div>
        </div>
      </section>

      <NumbersSentence items={story.numbers} />

      {story.blocks.map((block, index) => (
        <Block key={`${block.type}-${index}`} block={block} service={service} contactHref={contactHref} index={index} />
      ))}

      <CtaBand
        eyebrow={null}
        title={service.closing.title}
        accent={service.closing.accent}
        text={service.closing.text}
        primaryLabel={service.ctaLabel}
        primaryHref={contactHref}
        whatsappPath={service.path}
      />
    </main>
  );
}

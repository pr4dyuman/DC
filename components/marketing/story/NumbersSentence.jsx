import Figure from "@/components/marketing/ui/Figure";

// The agency's numbers in big type, each with its label under it, so a
// number never wraps away from what it counts. No boxes: a row on wide
// screens, one under another on phones. Only the owner's figures belong here
// (lib/marketing-stats.ts).
export default function NumbersSentence({ items }) {
  const columns = items.length >= 4 ? "lg:grid-cols-4" : items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <section aria-label="Digital Corvids in numbers" className="border-t border-white/10 px-[var(--site-gutter)] py-10 sm:py-12">
      <dl className={`mx-auto m-0 grid max-w-[var(--site-content)] gap-x-10 gap-y-7 sm:grid-cols-2 ${columns}`}>
        {items.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-[23rem] text-base font-bold uppercase leading-6 tracking-[0.06em] text-white">{item.label}</dt>
            <dd className="m-0 font-suifak leading-[0.95] text-[#F5EE30] text-[clamp(3rem,5.5vw,4.75rem)]">
              <Figure value={item.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

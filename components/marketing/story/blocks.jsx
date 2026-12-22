import PortfolioCaseCard from "@/components/marketing/portfolio/PortfolioCaseCard";
import { loadCaseStudies } from "@/lib/marketing-portfolio-store";

// Sections shared by the story pages and the Amazon ads page: a heading in a
// narrow column with its content beside it, and the content types they use.

// A section: its heading in a narrow column, its content beside it. Wide
// sections put the content under the heading instead.
export function Section({ id, title, intro, tone, wide = false, children }) {
  const yellow = tone === "yellow";
  return (
    <section
      aria-labelledby={id}
      className={`px-[var(--site-gutter)] py-12 sm:py-16 lg:py-20 ${
        yellow ? "bg-[#F5EE30] text-black" : "border-t border-white/10"
      }`}
    >
      <div
        className={`mx-auto grid max-w-[var(--site-content)] gap-8 ${
          wide ? "" : "lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-16"
        }`}
      >
        <div className={wide ? "max-w-3xl" : ""}>
          <h2 id={id} className="m-0 text-2xl font-bold uppercase leading-[1.1] text-balance sm:text-3xl xl:text-4xl">
            {title}
          </h2>
          {intro ? (
            <p className={`m-0 mt-4 text-base leading-7 ${yellow ? "text-black/80" : "text-gray-300"}`}>{intro}</p>
          ) : null}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function Problems({ items, tone }) {
  const rule = tone === "yellow" ? "border-black/20" : "border-white/10";
  return (
    <ul className={`m-0 list-none border-t p-0 ${rule}`}>
      {items.map((item) => (
        <li key={item.problem} className={`grid gap-2 border-b py-5 sm:grid-cols-2 sm:gap-8 ${rule}`}>
          <p className="m-0 text-lg font-bold leading-7">{item.problem}</p>
          <p className={`m-0 text-base leading-7 ${tone === "yellow" ? "text-black/80" : "text-gray-300"}`}>{item.fix}</p>
        </li>
      ))}
    </ul>
  );
}

export function Month({ steps, tone }) {
  const yellow = tone === "yellow";
  return (
    <ol className="m-0 list-none p-0">
      {steps.map((step) => (
        <li
          key={step.when}
          className={`grid gap-1 border-b py-5 first:pt-0 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-6 ${
            yellow ? "border-black/20" : "border-white/10"
          }`}
        >
          <p className={`m-0 font-suifak text-2xl leading-none ${yellow ? "text-black" : "text-[#F5EE30]"}`}>{step.when}</p>
          <div>
            <h3 className="m-0 text-lg font-bold leading-6">{step.title}</h3>
            <p className={`m-0 mt-2 text-base leading-7 ${yellow ? "text-black/80" : "text-gray-300"}`}>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// A real table. On phones each row stacks and repeats its column names.
export function DataTable({ columns, rows, tone, compact = false }) {
  const yellow = tone === "yellow";
  const rule = yellow ? "border-black/20" : "border-white/10";
  if (compact) return <CompactTable columns={columns} rows={rows} rule={rule} yellow={yellow} />;
  return (
    <table className="block w-full border-collapse text-left sm:table">
      <thead className="sr-only sm:not-sr-only sm:table-header-group">
        <tr className={`border-b-2 ${yellow ? "border-black" : "border-white/30"}`}>
          {columns.map((column) => (
            <th key={column} scope="col" className="pb-3 pr-6 text-xs font-bold uppercase tracking-[0.14em] align-bottom">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block sm:table-row-group">
        {rows.map((row) => (
          <tr key={row[0]} className={`block border-b py-4 sm:table-row sm:py-0 ${rule}`}>
            {row.map((cell, index) =>
              index === 0 ? (
                <th key={columns[index]} scope="row" className="block text-base font-bold leading-7 sm:table-cell sm:py-4 sm:pr-6 sm:align-top">
                  {cell}
                </th>
              ) : (
                <td
                  key={columns[index]}
                  className={`block pt-1 text-base leading-7 sm:table-cell sm:py-4 sm:pr-6 sm:align-top ${yellow ? "text-black/80" : "text-gray-300"}`}
                >
                  <span className={`text-[11px] font-bold uppercase tracking-[0.14em] sm:hidden ${yellow ? "text-black/60" : "text-white/55"}`}>
                    {columns[index].endsWith("?") ? columns[index] : `${columns[index]}:`}{" "}
                  </span>
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Short cells: a real table at every width. Under 360px the type and gaps
// shrink, so three columns of dates still fit.
function CompactTable({ columns, rows, rule, yellow }) {
  return (
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className={`border-b-2 ${yellow ? "border-black" : "border-white/30"}`}>
          {columns.map((column) => (
            <th key={column} scope="col" className="pb-3 pr-2 align-bottom text-[11px] font-bold uppercase leading-4 tracking-[0.04em] min-[360px]:pr-3 min-[360px]:tracking-[0.1em] sm:pr-6 sm:text-xs">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]} className={`border-b ${rule}`}>
            {row.map((cell, index) =>
              index === 0 ? (
                <th key={columns[index]} scope="row" className="py-3 pr-2 align-top text-xs font-bold leading-6 min-[360px]:pr-3 min-[360px]:text-sm sm:py-4 sm:pr-6 sm:text-base">
                  {cell}
                </th>
              ) : (
                <td key={columns[index]} className={`py-3 pr-2 align-top text-xs leading-6 min-[360px]:pr-3 min-[360px]:text-sm sm:py-4 sm:pr-6 sm:text-base ${yellow ? "text-black/80" : "text-gray-300"}`}>
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// What we do beside what we will not do.
export function Split({ yes, no, note }) {
  const column = (side, mark, tone) => (
    <div>
      <h3 className={`m-0 border-b-2 pb-3 text-lg font-bold uppercase ${tone}`}>{side.title}</h3>
      <ul className="m-0 list-none p-0">
        {side.items.map((item) => (
          <li key={item} className="flex gap-3 border-b border-white/10 py-3 text-base leading-7 text-white/90">
            <span aria-hidden="true" className="font-bold">{mark}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <>
      <div className="grid gap-8 sm:grid-cols-2">
        {column(yes, "✓", "border-[#F5EE30] text-[#F5EE30]")}
        {column(no, "✕", "border-orange-400 text-orange-300")}
      </div>
      {note ? <p className="m-0 mt-5 text-sm leading-6 text-white/60">{note}</p> : null}
    </>
  );
}

// A few figures that matter, very large, with their source below.
export function Figures({ items, note, tone }) {
  const yellow = tone === "yellow";
  return (
    <>
      <dl className="m-0 grid gap-8 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 text-lg font-bold leading-7">{item.label}</dt>
            <dd className="m-0 text-6xl font-bold leading-none tracking-tight tabular-nums sm:text-7xl">{item.value}</dd>
          </div>
        ))}
      </dl>
      <p className={`m-0 mt-6 text-sm leading-6 ${yellow ? "text-black/70" : "text-white/60"}`}>{note}</p>
    </>
  );
}

export function Rewrites({ items, note }) {
  return (
    <>
      <ul className="m-0 list-none border-t border-white/10 p-0">
        {items.map((item) => (
          <li key={item.before} className="border-b border-white/10 py-5">
            <p className="m-0 text-base text-white/55 line-through decoration-orange-400/80 decoration-2">
              <span className="sr-only">Instead of: </span>
              {item.before}
            </p>
            <p className="m-0 mt-2 text-lg font-bold leading-7 text-white">
              <span className="sr-only">We would write: </span>
              {item.after}
            </p>
            <p className="m-0 mt-2 text-sm leading-6 text-gray-400">{item.why}</p>
          </li>
        ))}
      </ul>
      {note ? <p className="m-0 mt-5 text-sm leading-6 text-white/60">{note}</p> : null}
    </>
  );
}

export function Worked({ rows, note }) {
  return (
    <div className="border border-white/15 bg-[#0b0b0b] p-5 sm:p-7">
      <p className="m-0 mb-3 inline-block rounded-sm border border-white/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">
        Example
      </p>
      <dl className="m-0">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-3 last:border-b-0">
            <dt className={`text-base leading-7 ${row.strong ? "font-bold text-white" : "text-gray-300"}`}>{row.label}</dt>
            <dd className={`m-0 shrink-0 text-right tabular-nums ${row.strong ? "font-suifak text-3xl text-[#F5EE30]" : "text-lg text-white"}`}>
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="m-0 mt-4 text-sm leading-6 text-white/60">{note}</p>
    </div>
  );
}

// Published portfolio projects, by slug: real work only.
export async function Work({ projects }) {
  const studies = (await loadCaseStudies()).filter((study) => projects.includes(study.slug));
  if (!studies.length) return null;
  return (
    <div className={`grid gap-5 ${studies.length > 1 ? "md:grid-cols-2" : ""}`}>
      {studies.map((study) => (
        <PortfolioCaseCard key={study.slug} study={study} media="poster" />
      ))}
    </div>
  );
}

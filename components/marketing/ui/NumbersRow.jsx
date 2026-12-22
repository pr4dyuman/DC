import Figure from "./Figure";

// A row of big numbers with a label under each (the owner asked for numbers
// first and fewer words). With an odd count, the first number spans the
// full width on phones so the grid has no gaps.
export default function NumbersRow({ items, className = "" }) {
  const columns = items.length === 5 ? "lg:grid-cols-5" : items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";

  return (
    <dl className={`m-0 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 ${columns} ${className}`}>
      {items.map((item, index) => (
        <div
          key={item.label}
          className={`flex flex-col-reverse justify-end gap-2 bg-black p-5 max-[360px]:p-4 sm:p-6 ${
            items.length % 2 === 1 && index === 0 ? "col-span-2 lg:col-span-1" : ""
          }`}
        >
          <dt className="text-xs font-bold uppercase leading-5 tracking-[0.12em] text-white/70">
            {item.label}
            {item.note ? <span className="block font-normal normal-case tracking-normal text-white/60">{item.note}</span> : null}
          </dt>
          <dd
            className={`m-0 font-suifak leading-none text-[clamp(2.25rem,4.2vw,3.75rem)] ${
              item.highlight ? "text-[#F5EE30]" : "text-white"
            }`}
          >
            <Figure value={item.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

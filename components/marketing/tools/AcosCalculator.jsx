"use client";

import { useId, useMemo, useState } from "react";

import { calculateAcos, parseAmount } from "@/lib/amazon-acos";

// The free Amazon ACoS calculator (/services/amazon-ads/acos-calculator).
// The maths is in lib/amazon-acos.ts. Everything runs in the browser; no
// number leaves the page.

const STARTING_VALUES = {
  price: "999",
  unitCost: "550",
  // Most Amazon.in prices include 18% GST; change it to the product's rate.
  gst: "18",
  keep: "10",
  adSpend: "",
  adSales: "",
  totalSales: "",
};

const percent = (value) => `${value.toLocaleString("en-IN", { maximumFractionDigits: 1 })}%`;
const times = (value) => `${value.toLocaleString("en-IN", { maximumFractionDigits: 2 })}x`;
const rupees = (value) =>
  `${value < 0 ? "−" : ""}₹${Math.abs(Math.round(value)).toLocaleString("en-IN")}`;

const VERDICTS = {
  "no-margin": {
    tone: "border-orange-400/60 bg-orange-400/10",
    text: "This product makes no profit before ads, so any ad spend loses money. Check the price and costs first.",
  },
  losing: {
    tone: "border-orange-400/60 bg-orange-400/10",
    text: "Your ACoS is above break-even: each sale from ads loses money. Cut the search terms that do not convert, or fix the listing.",
  },
  profitable: {
    tone: "border-[#F5EE30]/50 bg-[#F5EE30]/10",
    text: "Your ads make money, but less than the profit you want to keep. Bring ACoS down to your target.",
  },
  "on-target": {
    tone: "border-emerald-400/50 bg-emerald-400/10",
    text: "Your ACoS is at or under your target. You can raise budgets on what sells.",
  },
  unknown: {
    tone: "border-white/15 bg-white/[0.04]",
    text: "Add your ad spend and ad sales to see your ACoS, ROAS and whether the ads make money.",
  },
};

function Field({ id, label, hint, prefix, suffix, value, onChange }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold uppercase tracking-[0.14em] text-white/80">
        {label}
      </label>
      <div className="mt-2 flex items-center border-b border-white/30 focus-within:border-[#F5EE30]">
        {prefix ? <span className="pr-2 text-lg text-white/60">{prefix}</span> : null}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="w-full bg-transparent py-2 text-lg text-white outline-none placeholder:text-white/30"
          placeholder="0"
        />
        {suffix ? <span className="pl-2 text-lg text-white/60">{suffix}</span> : null}
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="m-0 mt-2 text-xs leading-5 text-white/60">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function Result({ label, value, note, highlight }) {
  return (
    <div className="flex flex-col-reverse justify-end gap-1 bg-[#0d0d0d] p-4 sm:p-5">
      <dt className="text-xs font-bold uppercase leading-5 tracking-[0.12em] text-white/70">
        {label}
        {note ? <span className="block font-normal normal-case tracking-normal text-white/60">{note}</span> : null}
      </dt>
      <dd className={`m-0 font-suifak text-4xl leading-none sm:text-5xl ${highlight ? "text-[#F5EE30]" : "text-white"}`}>
        {value}
      </dd>
    </div>
  );
}

// One entry of the split bar's key, with its colour.
function Key({ swatch, children }) {
  return (
    <li className="flex items-center gap-2">
      <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 ${swatch}`} />
      <span>{children}</span>
    </li>
  );
}

// What one sale's price is spent on: costs, ads and what is left.
function SaleSplit({ price, netPrice, unitCost, acos, usingTarget }) {
  if (!price || acos === null) return null;
  const tax = price - netPrice;
  const ads = (netPrice * acos) / 100;
  const left = netPrice - unitCost - ads;
  const share = (amount) => `${Math.max(0, Math.min(100, (amount / price) * 100))}%`;

  return (
    <figure className="m-0 mt-4 border border-white/10 bg-[#0d0d0d] p-4">
      <figcaption className="text-xs font-bold uppercase leading-5 tracking-[0.12em] text-white/70">
        On one {rupees(price)} sale {usingTarget ? "at your target ACoS" : "at your ACoS"}
      </figcaption>
      <div className="mt-3 flex h-7 overflow-hidden" aria-hidden="true">
        {tax > 0 ? <span className="bg-white/15" style={{ width: share(tax) }} /> : null}
        <span className="bg-white/35" style={{ width: share(unitCost) }} />
        <span className="bg-white/80" style={{ width: share(ads) }} />
        <span className={left < 0 ? "bg-orange-400" : "bg-[#F5EE30]"} style={{ width: share(left) }} />
      </div>
      <ul className="m-0 mt-3 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-sm text-white/80">
        {tax > 0 ? <Key swatch="bg-white/15">GST {rupees(tax)}</Key> : null}
        <Key swatch="bg-white/35">Costs {rupees(unitCost)}</Key>
        <Key swatch="bg-white/80">Ads {rupees(ads)}</Key>
        <Key swatch={left < 0 ? "bg-orange-400" : "bg-[#F5EE30]"}>
          <strong className={left < 0 ? "text-orange-300" : "text-[#F5EE30]"}>
            {left < 0 ? "Loss" : "Left"} {rupees(Math.abs(left))}
          </strong>
        </Key>
      </ul>
    </figure>
  );
}

export default function AcosCalculator() {
  const id = useId();
  const [values, setValues] = useState(STARTING_VALUES);
  const set = (key) => (value) => setValues((current) => ({ ...current, [key]: value }));

  const result = useMemo(
    () =>
      calculateAcos({
        price: parseAmount(values.price) ?? 0,
        unitCost: parseAmount(values.unitCost) ?? 0,
        gstPercent: parseAmount(values.gst),
        targetProfitPercent: parseAmount(values.keep) ?? 0,
        adSpend: parseAmount(values.adSpend),
        adSales: parseAmount(values.adSales),
        totalSales: parseAmount(values.totalSales),
      }),
    [values],
  );

  const verdict = VERDICTS[result.verdict];
  const price = parseAmount(values.price) ?? 0;
  const unitCost = parseAmount(values.unitCost) ?? 0;
  const dash = "–";

  const hasAds = result.acos !== null || result.roas !== null || result.tacos !== null;

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
      {/* On phones the results sit below the form, so show the two that matter first */}
      <p className="m-0 flex flex-wrap gap-x-6 gap-y-1 border-y border-white/15 py-3 text-base text-white lg:hidden" aria-hidden="true">
        <span>
          Break-even <strong className="text-[#F5EE30]">{result.breakEvenAcos === null ? dash : percent(result.breakEvenAcos)}</strong>
        </span>
        <span>
          Target <strong className="text-[#F5EE30]">{result.targetAcos === null ? dash : percent(result.targetAcos)}</strong>
        </span>
      </p>
      <form className="border border-white/10 bg-white/[0.03] p-6 sm:p-8" onSubmit={(event) => event.preventDefault()}>
        <fieldset className="m-0 border-0 p-0">
          <legend className="p-0 text-sm font-bold uppercase tracking-[0.16em] text-[#F5EE30]">Your product</legend>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Field id={`${id}-price`} label="Selling price" prefix="₹" value={values.price} onChange={set("price")} />
            <Field
              id={`${id}-cost`}
              label="Cost per unit"
              prefix="₹"
              hint="Product, Amazon fees, shipping and packing."
              value={values.unitCost}
              onChange={set("unitCost")}
            />
            <Field
              id={`${id}-gst`}
              label="GST inside the price"
              suffix="%"
              hint="Change to your product's rate, or 0. Amazon's ad sales leave tax out."
              value={values.gst}
              onChange={set("gst")}
            />
            <Field
              id={`${id}-keep`}
              label="Profit to keep after ads"
              suffix="%"
              hint="Share of the price without GST that you want left over."
              value={values.keep}
              onChange={set("keep")}
            />
          </div>
        </fieldset>
        <fieldset className="m-0 mt-8 border-0 border-t border-white/10 p-0 pt-8">
          <legend className="float-left w-full p-0 text-sm font-bold uppercase tracking-[0.16em] text-[#F5EE30]">
            Your ads (optional)
          </legend>
          <div className="clear-both grid gap-6 pt-6 sm:grid-cols-2">
            <Field id={`${id}-spend`} label="Ad spend" prefix="₹" value={values.adSpend} onChange={set("adSpend")} />
            <Field id={`${id}-sales`} label="Sales from ads" prefix="₹" value={values.adSales} onChange={set("adSales")} />
            <Field
              id={`${id}-total`}
              label="Total sales"
              prefix="₹"
              hint="Ads and organic, same period. For TACoS."
              value={values.totalSales}
              onChange={set("totalSales")}
            />
          </div>
        </fieldset>
      </form>

      <section aria-labelledby={`${id}-results`}>
        <h2 id={`${id}-results`} className="m-0 text-sm font-bold uppercase tracking-[0.16em] text-white/70">
          Your numbers
        </h2>
        <dl className="m-0 mt-4 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10">
          <Result
            highlight
            label="Break-even ACoS"
            note="Above this, ads lose money"
            value={result.breakEvenAcos === null ? dash : percent(result.breakEvenAcos)}
          />
          <Result
            highlight
            label="Target ACoS"
            note="Keeps your profit share"
            value={result.targetAcos === null ? dash : percent(result.targetAcos)}
          />
          <Result label="Break-even ROAS" value={result.breakEvenRoas === null ? dash : times(result.breakEvenRoas)} />
          <Result label="Target ROAS" value={result.targetRoas === null ? dash : times(result.targetRoas)} />
          {hasAds ? (
            <>
              <Result label="Your ACoS" value={result.acos === null ? dash : percent(result.acos)} />
              <Result label="Your ROAS" value={result.roas === null ? dash : times(result.roas)} />
              <Result label="Your TACoS" value={result.tacos === null ? dash : percent(result.tacos)} />
              <Result
                label="Profit from ad sales"
                note="After costs and ad spend"
                value={result.adProfit === null ? dash : rupees(result.adProfit)}
              />
            </>
          ) : null}
        </dl>
        <p role="status" aria-live="polite" className={`m-0 mt-4 border p-4 text-base leading-7 text-white ${verdict.tone}`}>
          {verdict.text}
        </p>
        <SaleSplit
          price={price}
          netPrice={result.netPrice}
          unitCost={unitCost}
          acos={result.acos ?? result.targetAcos}
          usingTarget={result.acos === null}
        />
      </section>
    </div>
  );
}

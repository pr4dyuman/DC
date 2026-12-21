"use client";

import { useId, useState } from "react";

import { parseAmount } from "@/lib/amazon-acos";
import { calculateBookingKeep } from "@/lib/booking-commission";

// The hotel page's hero tool: what a hotel keeps on the same bookings through
// a travel site and through its own website. Runs in the browser. The starting
// figures are examples the visitor replaces with their own.

const rupees = (value) => `${value < 0 ? "−" : ""}₹${Math.abs(Math.round(value)).toLocaleString("en-IN")}`;

function Field({ id, label, suffix, prefix, value, onChange }) {
  return (
    <label htmlFor={id} className="flex h-full flex-col">
      <span className="block text-xs font-bold uppercase leading-4 tracking-[0.08em] text-white/70">{label}</span>
      <span className="mt-auto flex items-center border-b border-white/30 pt-1.5 focus-within:border-[#F5EE30]">
        {prefix ? <span className="pr-1 text-white/60">{prefix}</span> : null}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full min-w-0 bg-transparent py-2.5 text-base text-white outline-none"
        />
        {suffix ? <span className="pl-1 text-white/60">{suffix}</span> : null}
      </span>
    </label>
  );
}

export default function CommissionCalculator({ rate, nights, commission, direct }) {
  const id = useId();
  const [values, setValues] = useState({
    rate: String(rate),
    nights: String(nights),
    commission: String(commission),
    direct: String(direct),
  });
  const set = (key) => (value) => setValues((current) => ({ ...current, [key]: value }));

  const result = calculateBookingKeep({
    rate: parseAmount(values.rate) ?? 0,
    nights: parseAmount(values.nights) ?? 0,
    commissionPercent: parseAmount(values.commission) ?? 0,
    directCostPercent: parseAmount(values.direct) ?? 0,
  });

  return (
    <div className="border border-white/15 bg-[#0b0b0b] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <p className="m-0 text-balance text-sm font-bold uppercase leading-6 tracking-[0.08em] text-white">What you keep in a month</p>
        <span className="shrink-0 rounded-sm border border-white/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">
          Example
        </span>
      </div>
      <p className="m-0 mt-1 text-xs leading-5 text-white/60">Put in your own numbers.</p>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
        <Field id={`${id}-rate`} label="Room rate a night" prefix="₹" value={values.rate} onChange={set("rate")} />
        <Field id={`${id}-nights`} label="Room nights a month" value={values.nights} onChange={set("nights")} />
        <Field id={`${id}-commission`} label="Travel site commission" suffix="%" value={values.commission} onChange={set("commission")} />
        <Field id={`${id}-direct`} label="Cost of a direct booking" suffix="%" value={values.direct} onChange={set("direct")} />
      </div>
      <dl className="m-0 mt-5 grid grid-cols-2 gap-px bg-white/10">
        <div className="bg-[#0b0b0b] pt-3 pr-3">
          <dt className="text-xs text-white/60">Through a travel site</dt>
          <dd className="m-0 mt-1 text-xl font-bold text-white">{rupees(result.viaSite)}</dd>
        </div>
        <div className="bg-[#0b0b0b] pt-3 pl-3">
          <dt className="text-xs text-white/60">Through your website</dt>
          <dd className="m-0 mt-1 text-xl font-bold text-white">{rupees(result.direct)}</dd>
        </div>
      </dl>
      <p role="status" aria-live="polite" className="m-0 mt-4 border-t border-white/10 pt-4 text-sm leading-6 text-white/80">
        The difference:{" "}
        <span className="font-suifak text-3xl leading-none text-[#F5EE30]">{rupees(result.difference)}</span> a month.
      </p>
    </div>
  );
}

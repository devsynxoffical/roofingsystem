"use client";

import { useState } from "react";

/*
  Roofing lead cost calculator. Starting values: cost per lead $13.40 (median of the 18
  campaigns in the cost report), job value $3,750 (Dallas case study: $127,500 / 34 installs),
  close rate 18% (Florida case study: 26 of 142 opportunities won). The booking rate has no
  published figure, so 25% is an example the visitor is asked to replace.
*/
const FIELDS = [
  { key: "budget", label: "Monthly ad budget", prefix: "$", start: 3000, step: 100, note: "What you plan to spend on ads each month" },
  { key: "cpl", label: "Cost per lead", prefix: "$", start: 13.4, step: 0.1, note: "Starting value: median of our 18 published campaigns" },
  { key: "book", label: "Leads that book an inspection", suffix: "%", start: 25, step: 1, note: "Example only. Enter your own rate" },
  { key: "close", label: "Inspections that sign", suffix: "%", start: 18, step: 1, note: "Starting value: 26 of 142 opportunities won in a Florida case study" },
  { key: "job", label: "Average job value", prefix: "$", start: 3750, step: 50, note: "Starting value: $127,500 across 34 installs in a Dallas case study" },
] as const;

type Key = (typeof FIELDS)[number]["key"];

const usd = (n: number, digits = 0) =>
  Number.isFinite(n) ? n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits }) : "n/a";
const count = (n: number) => (Number.isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: 1 }) : "n/a");

export function LeadCostCalculator() {
  const [v, setV] = useState<Record<Key, string>>(() => Object.fromEntries(FIELDS.map((f) => [f.key, String(f.start)])) as Record<Key, string>);
  const n = (k: Key) => {
    const x = parseFloat(v[k]);
    return Number.isFinite(x) && x >= 0 ? x : 0;
  };
  const leads = n("cpl") > 0 ? n("budget") / n("cpl") : NaN;
  const inspections = leads * (Math.min(n("book"), 100) / 100);
  const jobs = inspections * (Math.min(n("close"), 100) / 100);
  const revenue = jobs * n("job");
  const perInspection = inspections > 0 ? n("budget") / inspections : NaN;
  const perJob = jobs > 0 ? n("budget") / jobs : NaN;
  const roas = n("budget") > 0 && Number.isFinite(revenue) ? revenue / n("budget") : NaN;

  const results: [string, string][] = [
    ["Leads per month", count(leads)],
    ["Booked inspections", count(inspections)],
    ["Signed jobs", count(jobs)],
    ["Revenue", usd(revenue)],
    ["Ad cost per inspection", usd(perInspection)],
    ["Ad cost per signed job", usd(perJob)],
    ["Return on ad spend", Number.isFinite(roas) ? `${roas.toFixed(1)}x` : "n/a"],
  ];

  return (
    <section id="calculator" aria-labelledby="calculator-title" className="mb-14 scroll-mt-28 rounded-3xl border border-zinc-200 bg-zinc-50 p-5 sm:p-8">
      <h2 id="calculator-title" className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">Roofing lead cost calculator</h2>
      <p className="mt-2 text-zinc-600">Change any number. The results update as you type. Nothing you enter is stored or sent.</p>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          {FIELDS.map((f) => (
            <label key={f.key} className="block">
              <span className="text-sm font-bold text-zinc-900">{f.label}</span>
              <span className="mt-1.5 flex items-center rounded-xl border border-zinc-300 bg-white focus-within:border-[#ed1c24]">
                {"prefix" in f && <span className="pl-3 text-zinc-500">{f.prefix}</span>}
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={f.step}
                  value={v[f.key]}
                  onChange={(e) => setV((s) => ({ ...s, [f.key]: e.target.value }))}
                  className="w-full min-w-0 bg-transparent px-3 py-2.5 text-base font-semibold text-zinc-900 outline-none"
                />
                {"suffix" in f && <span className="pr-3 text-zinc-500">{f.suffix}</span>}
              </span>
              <span className="mt-1 block text-xs text-zinc-500">{f.note}</span>
            </label>
          ))}
        </form>
        <div aria-live="polite" className="self-start rounded-2xl border border-zinc-200 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b3111a]">Your numbers</p>
          <dl className="mt-3 divide-y divide-zinc-100">
            {results.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-sm text-zinc-600">{label}</dt>
                <dd className="text-lg font-extrabold text-zinc-900">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-zinc-500">
            An estimate from the numbers you entered, not a promised result. Ad spend only; management and creative are not included.
          </p>
        </div>
      </div>
    </section>
  );
}

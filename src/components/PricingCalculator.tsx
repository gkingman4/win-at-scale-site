"use client";

import { useMemo, useState } from "react";
import {
  BENCHMARK_PER_STORE,
  formatUsd,
  monthlyCost,
  benchmarkMonthly,
  type PlanId,
} from "@/lib/pricing";

const TOGGLES: { id: PlanId; label: string }[] = [
  { id: "single", label: "Single Pillar" },
  { id: "allin", label: "All-In" },
  { id: "founding", label: "Founding Operator" },
];

export function PricingCalculator() {
  const [stores, setStores] = useState(8);
  const [plan, setPlan] = useState<PlanId>("allin");

  const figures = useMemo(() => {
    const monthly = monthlyCost(plan, stores);
    const tools = benchmarkMonthly(stores);
    const monthlySavings = tools - monthly;
    return {
      monthly,
      tools,
      monthlySavings,
      annualSavings: monthlySavings * 12,
    };
  }, [plan, stores]);

  return (
    <div className="rounded-xl border border-line bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Store-count calculator</p>
          <p className="mt-2 font-display text-2xl font-bold text-obsidian">
            <span className="kpi">{stores}</span> {stores === 1 ? "store" : "stores"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {TOGGLES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`rounded-md px-3 py-2 text-sm font-semibold ${
                plan === item.id ? "bg-obsidian text-white" : "bg-cloud text-obsidian ring-1 ring-line"
              }`}
              onClick={() => setPlan(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <label className="mt-6 block">
        <span className="sr-only">Number of stores</span>
        <input
          type="range"
          min={1}
          max={50}
          value={stores}
          onChange={(event) => setStores(Number(event.target.value))}
          className="w-full accent-crimson"
        />
        <span className="mt-2 flex justify-between text-xs text-muted">
          <span className="kpi">1</span>
          <span className="kpi">50</span>
        </span>
      </label>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-cloud p-4">
          <dt className="text-xs uppercase tracking-[0.14em] text-muted">Win at Scale / mo</dt>
          <dd className="kpi mt-2 text-2xl font-semibold text-obsidian">{formatUsd(figures.monthly)}</dd>
        </div>
        <div className="rounded-lg bg-cloud p-4">
          <dt className="text-xs uppercase tracking-[0.14em] text-muted">5 separate tools / mo</dt>
          <dd className="kpi mt-2 text-2xl font-semibold text-obsidian">{formatUsd(figures.tools)}</dd>
        </div>
        <div className="rounded-lg bg-cloud p-4">
          <dt className="text-xs uppercase tracking-[0.14em] text-muted">
            {figures.monthlySavings >= 0 ? "Monthly savings" : "Monthly minimum gap"}
          </dt>
          <dd className={`kpi mt-2 text-2xl font-semibold ${figures.monthlySavings >= 0 ? "text-teal" : "text-obsidian"}`}>
            {formatUsd(Math.abs(figures.monthlySavings))}
          </dd>
        </div>
        <div className="rounded-lg bg-obsidian p-4 text-white">
          <dt className="text-xs uppercase tracking-[0.14em] text-white/70">
            {figures.annualSavings >= 0 ? "Annual savings" : "Annual minimum gap"}
          </dt>
          <dd className="kpi mt-2 text-2xl font-semibold">{formatUsd(Math.abs(figures.annualSavings))}</dd>
        </div>
      </dl>
      <p className="mt-4 text-sm leading-6 text-muted">
        Benchmark assumes five separate tools at about {formatUsd(BENCHMARK_PER_STORE)} per store per month.
        Single Pillar is {formatUsd(129)} per store with a {formatUsd(299)} monthly minimum. All-In is{" "}
        {formatUsd(249)} per store with a {formatUsd(499)} monthly minimum. Founding Operator locks{" "}
        {formatUsd(199)} per store for life.
        {figures.monthlySavings < 0
          ? " At this store count the monthly minimum sits above the five-tool benchmark. Savings appear as soon as the per-store rate clears that floor."
          : ""}
        {stores >= 10 ? " At 10 or more stores, Enterprise All-In is $199 per store per month plus $1,500 white-glove onboarding." : ""}
      </p>
    </div>
  );
}

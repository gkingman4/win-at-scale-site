"use client";

import { useState } from "react";
import { SOP_CATEGORIES, SOP_STARTER_COUNT } from "@/lib/sops";

export function SopStarterPack() {
  const [active, setActive] = useState<(typeof SOP_CATEGORIES)[number]["id"]>("bay");
  const category = SOP_CATEGORIES.find((item) => item.id === active) ?? SOP_CATEGORIES[0];

  return (
    <section id="sops" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">Day-one starter pack</p>
        <h2 className="mt-3 max-w-4xl font-display text-3xl font-extrabold tracking-tight text-obsidian sm:text-4xl">
          Zero Blank Pages: 40 Ready-to-Run Tire & Auto SOPs + 40 Matching 5-Minute E-Learning Modules Included on Day
          One
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
          Each of the {SOP_STARTER_COUNT} SOPs is paired 1-to-1 with a ready-to-run 5-minute e-learning module and a
          scored comprehension quiz. Adopt the pack in one click, auto-brand it with the client logo, and edit any SOP
          or lesson with the AI Co-Pilot.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-line bg-cloud p-4">
            <p className="kpi text-2xl font-semibold text-obsidian">40 + 40</p>
            <p className="mt-1 text-sm text-muted">SOPs paired 1-to-1 with 5-minute modules and quizzes</p>
          </div>
          <div className="rounded-xl border border-line bg-cloud p-4">
            <p className="font-display text-lg font-bold text-obsidian">1-click adopt</p>
            <p className="mt-1 text-sm text-muted">Auto-branded with the client logo and ready on day one</p>
          </div>
          <div className="rounded-xl border border-line bg-cloud p-4">
            <p className="font-display text-lg font-bold text-obsidian">AI Co-Pilot</p>
            <p className="mt-1 text-sm text-muted">Edit any SOP, lesson, or quiz to match how your shops run</p>
          </div>
        </div>

        <div className="mt-10 overflow-x-auto">
          <div className="flex min-w-max gap-2" role="tablist" aria-label="SOP categories">
            {SOP_CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === active}
                className={`rounded-md px-3.5 py-2 text-sm font-semibold ${
                  item.id === active ? "bg-obsidian text-white" : "bg-cloud text-obsidian ring-1 ring-line"
                }`}
                onClick={() => setActive(item.id)}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-line bg-cloud p-5 sm:p-6" role="tabpanel">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-2xl font-bold text-obsidian">{category.label}</h3>
            <p className="kpi text-sm text-muted">
              {category.titles.length} SOPs · {category.titles.length} matching lessons
            </p>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted">
            Each title below includes the shop-floor SOP plus its matching 5-minute e-learning module and scored
            comprehension quiz.
          </p>
          <ol className="mt-5 grid gap-2 md:grid-cols-2">
            {category.titles.map((title, index) => (
              <li
                key={title}
                className="flex gap-3 rounded-lg border border-line bg-white px-3 py-3 text-sm leading-6 text-obsidian"
              >
                <span className="kpi shrink-0 text-muted">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  {title}
                  <span className="mt-1 block text-xs text-muted">Paired 5-min module + scored quiz</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

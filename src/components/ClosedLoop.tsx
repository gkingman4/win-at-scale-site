"use client";

import { useState } from "react";

const TABS = [
  {
    id: "audits",
    label: "Audits",
    accent: "text-crimson",
    bar: "bg-crimson",
    points: [
      "Offline-ready mobile checklists for district and store walks.",
      "Mandatory live camera photo proof. Camera-roll uploads are rejected.",
      "Critical misses fire 24-hour alerts to the named owner.",
      "360 Team Rotation splits the store so every teammate audits one section.",
      "Peer Visit Codes let another location score one team without seeing financials.",
    ],
  },
  {
    id: "learn",
    label: "Learn",
    accent: "text-gold",
    bar: "bg-gold",
    points: [
      "Role-based 5-minute micro-lessons built for the bay, the counter, and the office.",
      "Scored quizzes confirm the standard landed, not just that a video played.",
      "Store manager dashboards show completion by person, role, and store.",
      "Teammates see only their own assignments. Managers see the store.",
    ],
  },
  {
    id: "disc",
    label: "Group DISC",
    accent: "text-teal",
    bar: "bg-teal",
    points: [
      "4-quadrant store team maps so managers see how the crew actually works.",
      "Private 1-on-1 Manager Coaching Playbooks for each teammate.",
      "Coaching language matches DISC style after the lesson is complete.",
    ],
  },
  {
    id: "sops",
    label: "SOPs, Handbooks & Org Chart",
    accent: "text-obsidian",
    bar: "bg-obsidian",
    points: [
      "Living, versioned playbooks with digital sign-offs.",
      "Custom client logo and branding on handbooks and SOPs.",
      "Visual org chart with DISC badges and open seats.",
    ],
  },
  {
    id: "copilot",
    label: "AI Operations Co-Pilot",
    accent: "text-crimson",
    bar: "bg-crimson",
    points: [
      "A private per-client workspace. Your SOPs stay in your company.",
      "Turns a repeat audit miss into a 5-minute lesson and quiz.",
      "Builds SOP, handbook, and e-learning updates in minutes.",
    ],
  },
] as const;

export function ClosedLoop() {
  const [active, setActive] = useState<(typeof TABS)[number]["id"]>("audits");
  const tab = TABS.find((item) => item.id === active) ?? TABS[0];

  return (
    <section id="closed-loop" className="bg-cloud py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">Closed-loop operating system</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-obsidian sm:text-4xl">
          One weekly rhythm. Every location runs the same way.
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          <li className="rounded-xl border border-line bg-white p-5">
            <p className="kpi text-xs uppercase tracking-[0.16em] text-crimson">Tuesday 9:00 AM</p>
            <p className="mt-2 font-display text-xl font-bold">15-minute phone audit catches a repeat miss.</p>
          </li>
          <li className="rounded-xl border border-line bg-white p-5">
            <p className="kpi text-xs uppercase tracking-[0.16em] text-gold">Tuesday 2:00 PM</p>
            <p className="mt-2 font-display text-xl font-bold">
              Per-client AI Co-Pilot turns that miss into a 5-minute micro-lesson and quiz.
            </p>
          </li>
          <li className="rounded-xl border border-line bg-white p-5">
            <p className="kpi text-xs uppercase tracking-[0.16em] text-teal">Friday 5:00 PM</p>
            <p className="mt-2 font-display text-xl font-bold">
              Store managers track 100% completion and coach each teammate by DISC style.
            </p>
          </li>
        </ol>

        <div className="mt-10 overflow-x-auto">
          <div className="flex min-w-max gap-2" role="tablist" aria-label="Platform pillars">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === active}
                className={`rounded-md px-3.5 py-2 text-sm font-semibold ${
                  item.id === active ? "bg-obsidian text-white" : "bg-white text-obsidian ring-1 ring-line"
                }`}
                onClick={() => setActive(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-line bg-white p-6" role="tabpanel">
          <div className={`h-1 w-16 ${tab.bar}`} />
          <h3 className={`mt-4 font-display text-2xl font-bold ${tab.accent}`}>{tab.label}</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {tab.points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-6 text-muted">
                <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tab.bar}`} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

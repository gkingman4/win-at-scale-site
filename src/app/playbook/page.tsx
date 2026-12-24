import { cookies } from "next/headers";
import { Suspense } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PlaybookForm } from "@/components/LeadForms";
import { verifySignedValue } from "@/lib/crypto";
import { PLAYBOOK_SECTIONS, ROTATION_PLAYBOOK } from "@/lib/playbook";

export const metadata = {
  title: "50-Point Audit Playbook | Win at Scale",
  robots: { index: false, follow: false },
};

async function PlaybookBody() {
  const token = (await cookies()).get("was_playbook")?.value;
  const unlocked = await verifySignedValue(token, "playbook-unlocked");

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-extrabold">Unlock the 50-point playbook</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Enter your details and the checklist opens immediately.
        </p>
        <div className="mt-6 rounded-xl border border-line p-5">
          <PlaybookForm />
        </div>
      </div>
    );
  }

  const numbered = PLAYBOOK_SECTIONS.map((section, sectionIndex) => {
    const start =
      PLAYBOOK_SECTIONS.slice(0, sectionIndex).reduce((sum, item) => sum + item.items.length, 0) + 1;
    return { ...section, start };
  });
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Unlocked</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight">
        50-Point Multi-Unit Tire & Auto Store Audit + 360 Rotation Playbook
      </h1>
      <p className="mt-4 text-sm leading-6 text-muted">
        Run this as a weekly operating rhythm. Photo-proof the misses. Turn repeat misses into 5-minute lessons.
      </p>
      <a
        href="/api/playbook/download"
        className="mt-6 inline-flex rounded-md bg-crimson px-4 py-2.5 text-sm font-semibold text-white"
      >
        Download checklist summary
      </a>
      <div className="mt-10 space-y-8">
        {numbered.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-2xl font-bold">{section.title}</h2>
            <ol className="mt-3 space-y-2">
              {section.items.map((item, index) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-obsidian">
                  <span className="kpi text-muted">{String(section.start + index).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}
        <section>
          <h2 className="font-display text-2xl font-bold">360 Rotation Playbook</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6">
            {ROTATION_PLAYBOOK.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

export default function PlaybookPage() {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />
      <main className="flex-1 bg-white">
        <Suspense fallback={<p className="px-4 py-16 text-sm text-muted">Loading playbook…</p>}>
          <PlaybookBody />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}

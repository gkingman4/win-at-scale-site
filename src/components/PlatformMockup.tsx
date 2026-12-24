export function PlatformMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b1220] shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold" />
          <span className="h-2.5 w-2.5 rounded-full bg-teal" />
        </div>
        <p className="kpi text-[11px] uppercase tracking-[0.18em] text-white/60">Store 04 · Weekly loop</p>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        <article className="rounded-lg border border-crimson/40 bg-crimson/10 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">Audit miss</p>
          <p className="mt-2 font-display text-lg font-bold text-white">Torque stick skipped</p>
          <p className="mt-2 text-sm leading-6 text-white/70">
            Tuesday 9:00 AM phone audit. Live camera proof missing on bay 2.
          </p>
          <p className="kpi mt-3 text-xs text-white/50">ST-04 · CRIT-24H</p>
        </article>
        <article className="rounded-lg border border-gold/40 bg-gold/10 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">AI Co-Pilot lesson</p>
          <p className="mt-2 font-display text-lg font-bold text-white">Torque-stick lesson</p>
          <p className="mt-2 text-sm leading-6 text-white/70">
            Tuesday 2:00 PM. The miss becomes a role-based micro-lesson for techs.
          </p>
          <p className="kpi mt-3 text-xs text-white/50">LEARN · 05:00</p>
        </article>
        <article className="rounded-lg border border-teal/40 bg-teal/10 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">DISC coaching</p>
          <p className="mt-2 font-display text-lg font-bold text-white">100% completion</p>
          <p className="mt-2 text-sm leading-6 text-white/70">
            Friday 5:00 PM. Store manager coaches each teammate by DISC style.
          </p>
          <p className="kpi mt-3 text-xs text-white/50">DISC · 4 QUAD</p>
        </article>
      </div>
    </div>
  );
}

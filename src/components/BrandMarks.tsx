export function ChampionshipCrest({ className = "h-10 w-9" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/championship-crest.svg" alt="" className={className} />
  );
}

export function CompassMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/compass-mark.svg" alt="" className={className} />
  );
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <ChampionshipCrest className="h-10 w-9 shrink-0" />
      <span className="leading-none">
        <span
          className={`block font-display text-[1.15rem] font-extrabold tracking-tight ${
            light ? "text-white" : "text-obsidian"
          }`}
        >
          Win at Scale
        </span>
        <span
          className={`mt-1 block text-[0.65rem] font-medium uppercase tracking-[0.16em] ${
            light ? "text-white/70" : "text-muted"
          }`}
        >
          All Locations. One Direction.
        </span>
      </span>
    </span>
  );
}

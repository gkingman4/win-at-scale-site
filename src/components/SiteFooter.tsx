import { Wordmark } from "@/components/BrandMarks";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-obsidian py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <Wordmark light />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
            The multi-unit operating platform. Photo-proof audits, 5-minute learning, Group DISC, living SOPs, and a
            per-client AI Operations Co-Pilot.
          </p>
        </div>
        <div className="grid gap-2 text-sm text-white/80">
          <a href="#platform" className="hover:text-white">
            Platform
          </a>
          <a href="#pricing" className="hover:text-white">
            Pricing
          </a>
          <a href="#playbook" className="hover:text-white">
            Free Playbook
          </a>
          <a href="https://winatscale.app" className="hover:text-white">
            Client Login
          </a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 text-xs text-white/50 sm:px-6">
        © 2026 Win at Scale. Marketing site for winatscale.com. Client workspace lives at winatscale.app.
      </p>
    </footer>
  );
}

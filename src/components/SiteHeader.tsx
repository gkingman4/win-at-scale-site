"use client";

import { useState } from "react";
import { Wordmark } from "@/components/BrandMarks";
import { clientLoginLink } from "@/lib/site";

const LINKS = [
  { href: "#platform", label: "Platform" },
  { href: "#closed-loop", label: "Closed Loop" },
  { href: "#pricing", label: "Pricing" },
  { href: "#industries", label: "Industries" },
  { href: "#playbook", label: "Free Playbook" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="min-w-0" onClick={() => setOpen(false)}>
          <Wordmark />
        </a>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-obsidian/80 hover:text-obsidian"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={clientLoginLink.href}
            className="rounded-md border border-obsidian px-3.5 py-2 text-sm font-semibold text-obsidian hover:bg-cloud"
          >
            {clientLoginLink.label}
          </a>
          <a
            href="#walkthrough"
            className="rounded-md bg-crimson px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#b91c1c]"
          >
            Book a 15-Min Walkthrough
          </a>
        </div>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 bg-obsidian" />
            <span className="block h-0.5 w-5 bg-obsidian" />
            <span className="block h-0.5 w-5 bg-obsidian" />
          </span>
        </button>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-medium text-obsidian"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={clientLoginLink.href}
              className="rounded-md border border-obsidian px-3.5 py-2 text-center text-sm font-semibold"
              onClick={() => setOpen(false)}
            >
              {clientLoginLink.label}
            </a>
            <a
              href="#walkthrough"
              className="rounded-md bg-crimson px-3.5 py-2 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Book a 15-Min Walkthrough
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

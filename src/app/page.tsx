import { CompassMark } from "@/components/BrandMarks";
import { ClosedLoop } from "@/components/ClosedLoop";
import { PlaybookForm, WalkthroughForm } from "@/components/LeadForms";
import { PlatformMockup } from "@/components/PlatformMockup";
import { PricingCalculator } from "@/components/PricingCalculator";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SopStarterPack } from "@/components/SopStarterPack";

const INDUSTRIES = [
  { name: "Tire & Auto Service", copy: "Bay standards, torque proof, advisor process, and multi-store consistency." },
  { name: "Quick-Lube", copy: "Speed with a standard: arrival, bay flow, upsell tied to inspection, and close." },
  { name: "Collision", copy: "Estimate-to-delivery discipline, photo proof, and manager coaching across shops." },
  { name: "Car Wash", copy: "Site walks, chemical and equipment checks, and shift-level completion." },
  { name: "Home Services", copy: "Truck, warehouse, and field standards that travel with every crew." },
  { name: "Multi-Unit Retail", copy: "Floor standards, opening and closing, and one direction across every door." },
];

export default function Home() {
  return (
    <div id="top" className="flex min-h-full flex-col">
      <SiteHeader />
      <main>
        <section className="bg-obsidian text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div>
              <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                <CompassMark className="h-5 w-5 shrink-0" />
                <span>The Multi-Unit Operating Platform · All Locations. One Direction.</span>
              </p>
              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                Store #1 Runs Like Clockwork. Make Store #10 Run the Same Way.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                One closed-loop platform connecting <strong className="font-semibold text-white">photo-proof store audits</strong>,{" "}
                <strong className="font-semibold text-white">5-minute role-based e-learning</strong>,{" "}
                <strong className="font-semibold text-white">Group DISC coaching</strong>,{" "}
                <strong className="font-semibold text-white">living SOPs & handbooks</strong>,{" "}
                <strong className="font-semibold text-white">multi-unit org charts</strong>, and a{" "}
                <strong className="font-semibold text-white">per-client AI Operations Co-Pilot</strong>.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#walkthrough"
                  className="rounded-md bg-crimson px-5 py-3 text-center text-sm font-semibold text-white hover:bg-[#b91c1c]"
                >
                  Book a 15-Min Live Walkthrough
                </a>
                <a
                  href="#playbook"
                  className="rounded-md border border-white/25 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-white/5"
                >
                  Get the Free 50-Point Audit Playbook
                </a>
              </div>
            </div>
            <PlatformMockup />
          </div>
        </section>

        <section id="platform" className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">The platform</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Buy one piece, or run the whole operating system.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              Win at Scale is built for operators who already know what a well-run store looks like. The job is making
              every other location run that way, every week, without the owner living in the bay.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <article className="rounded-xl border border-line p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-crimson">Win at Scale Audits</p>
                <h3 className="mt-2 font-display text-2xl font-bold">See the miss. Prove the fix.</h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Mobile checklists, live camera photo proof, critical 24-hour alerts, 360 rotation, and peer visit codes.
                </p>
              </article>
              <article className="rounded-xl border border-line p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Win at Scale Learn</p>
                <h3 className="mt-2 font-display text-2xl font-bold">Five minutes. Then a quiz.</h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Role-based micro-lessons, scored quizzes, and store manager completion dashboards.
                </p>
              </article>
              <article className="rounded-xl border border-line p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Win at Scale DISC</p>
                <h3 className="mt-2 font-display text-2xl font-bold">Coach the person in front of you.</h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  4-quadrant store team maps and private 1-on-1 manager coaching playbooks.
                </p>
              </article>
            </div>
          </div>
        </section>

        <ClosedLoop />

        <SopStarterPack />

        <section id="pricing" className="bg-cloud py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="rounded-xl border border-gold/40 bg-[#fffbeb] px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Founding Operator Launch</p>
              <p className="mt-1 font-display text-xl font-bold text-obsidian">
                Lock in <span className="kpi">$199/store/mo</span> for life. First 25 non-ASL multi-unit companies.
              </p>
            </div>
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-crimson">Pricing</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Buy one piece or go all-in.
            </h2>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <article className="rounded-xl border border-line bg-white p-6">
                <p className="text-sm font-semibold text-muted">Single Pillar</p>
                <p className="mt-2 font-display text-3xl font-extrabold">
                  <span className="kpi">$129</span>
                  <span className="text-lg font-semibold text-muted"> / store / mo</span>
                </p>
                <p className="kpi mt-1 text-sm text-muted">$299/mo minimum</p>
                <p className="mt-4 text-sm leading-6 text-muted">
                  Pick Audits or Learn to solve the number-one pain point today. Flip the rest on with one switch later.
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-obsidian">
                  <li className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span>
                      <span className="font-semibold">Learn:</span> 40 Ready-to-Run 5-Min Tire & Auto E-Learning Modules
                      + Quizzes (1-Click Adopt)
                    </span>
                  </li>
                </ul>
              </article>
              <article className="rounded-xl border-2 border-crimson bg-white p-6">
                <p className="text-sm font-semibold text-crimson">All-In Operating Platform · Most Popular</p>
                <p className="mt-2 font-display text-3xl font-extrabold">
                  <span className="kpi">$249</span>
                  <span className="text-lg font-semibold text-muted"> / store / mo</span>
                </p>
                <p className="kpi mt-1 text-sm text-muted">$499/mo minimum</p>
                <p className="mt-4 text-sm leading-6 text-muted">
                  Audits + Learn + Group DISC + Living SOPs & Handbooks + Custom Branding + Org Chart + AI Operations
                  Co-Pilot.
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-obsidian">
                  <li className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                    <span>40 Tire & Auto SOPs + 40 Matching 5-Min E-Learning Modules Day One</span>
                  </li>
                </ul>
              </article>
              <article className="rounded-xl border border-line bg-white p-6">
                <p className="text-sm font-semibold text-muted">Enterprise · 10+ stores</p>
                <p className="mt-2 font-display text-3xl font-extrabold">
                  <span className="kpi">$199</span>
                  <span className="text-lg font-semibold text-muted"> / store / mo</span>
                </p>
                <p className="kpi mt-1 text-sm text-muted">+ $1,500 white-glove onboarding</p>
                <p className="mt-4 text-sm leading-6 text-muted">
                  We upload your logo, org chart, and first 10 SOPs so the platform opens already looking like your company.
                </p>
              </article>
              <article className="rounded-xl border border-line bg-cloud p-6">
                <p className="text-sm font-semibold text-muted">Full ASL Group Members</p>
                <p className="mt-2 font-display text-3xl font-extrabold">
                  <span className="kpi">$0</span>
                  <span className="text-lg font-semibold text-muted"> / mo</span>
                </p>
                <p className="mt-4 text-sm leading-6 text-muted">
                  All-In Platform included with Full Advanced Shop Leadership membership.
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-obsidian">
                  <li className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                    <span>40 Tire & Auto SOPs + 40 Matching 5-Min E-Learning Modules Day One</span>
                  </li>
                </ul>
              </article>
            </div>
            <div className="mt-8">
              <PricingCalculator />
            </div>
          </div>
        </section>

        <section id="industries" className="bg-obsidian py-20 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Industries</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Born in Tire & Automotive. Built for Every Multi-Unit Operator.
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INDUSTRIES.map((industry) => (
                <article key={industry.name} className="rounded-xl border border-white/10 bg-white/5 p-5">
                  <h3 className="font-display text-xl font-bold">{industry.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">{industry.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cloud py-20">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
            <div id="playbook" className="rounded-xl border border-line bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Free lead magnet</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
                Download the 50-Point Multi-Unit Tire & Auto Store Audit + 360 Rotation Playbook
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Name, email, company, and store count unlock a crisp checklist you can run this week.
              </p>
              <div className="mt-6">
                <PlaybookForm />
              </div>
            </div>
            <div id="walkthrough" className="rounded-xl border border-line bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">15-minute walkthrough</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
                See the closed loop on a live store week.
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Tell us the store count and the first problem you want solved. We will walk the platform in 15 minutes.
              </p>
              <div className="mt-6">
                <WalkthroughForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

import { cookies } from "next/headers";
import { Suspense } from "react";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { verifySignedValue } from "@/lib/crypto";
import { listPlaybookLeads, listWalkthroughLeads } from "@/lib/leads";

export const metadata = {
  title: "Lead inbox | Win at Scale",
  robots: { index: false, follow: false },
};

function formatWhen(value: string | Date) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toISOString().replace("T", " ").slice(0, 16);
}

async function AdminBody() {
  const token = (await cookies()).get("was_admin")?.value;
  const allowed = await verifySignedValue(token, "admin-leads");

  if (!allowed) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-display text-3xl font-extrabold">Lead inbox</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Enter the admin access code to view walkthrough requests and playbook leads.
        </p>
        <AdminLoginForm />
      </div>
    );
  }

  const [playbook, walkthrough] = await Promise.all([listPlaybookLeads(), listWalkthroughLeads()]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold">Lead inbox</h1>
          <p className="mt-2 text-sm text-muted">
            {walkthrough.length} walkthrough {walkthrough.length === 1 ? "request" : "requests"} · {playbook.length}{" "}
            playbook {playbook.length === 1 ? "lead" : "leads"}
          </p>
        </div>
        <a
          href="/api/admin/export"
          className="rounded-md bg-crimson px-4 py-2.5 text-center text-sm font-semibold text-white"
        >
          Export CSV
        </a>
      </div>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">Walkthrough requests</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-cloud text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="px-3 py-2">When</th>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Email</th>
                <th className="px-3 py-2">Phone</th>
                <th className="px-3 py-2">Company</th>
                <th className="px-3 py-2">Stores</th>
                <th className="px-3 py-2">Interest</th>
                <th className="px-3 py-2">Timeframe</th>
              </tr>
            </thead>
            <tbody>
              {walkthrough.length === 0 ? (
                <tr>
                  <td className="px-3 py-4 text-muted" colSpan={8}>
                    No walkthrough requests yet.
                  </td>
                </tr>
              ) : (
                walkthrough.map((row) => (
                  <tr key={row.id} className="border-t border-line">
                    <td className="kpi px-3 py-2 whitespace-nowrap">{formatWhen(row.created_at)}</td>
                    <td className="px-3 py-2">{row.name}</td>
                    <td className="px-3 py-2">{row.email}</td>
                    <td className="px-3 py-2">{row.phone}</td>
                    <td className="px-3 py-2">{row.company}</td>
                    <td className="kpi px-3 py-2">{row.store_count}</td>
                    <td className="px-3 py-2">{row.primary_interest}</td>
                    <td className="px-3 py-2">{row.preferred_timeframe}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">Playbook leads</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-cloud text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="px-3 py-2">When</th>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Email</th>
                <th className="px-3 py-2">Company</th>
                <th className="px-3 py-2">Stores</th>
              </tr>
            </thead>
            <tbody>
              {playbook.length === 0 ? (
                <tr>
                  <td className="px-3 py-4 text-muted" colSpan={5}>
                    No playbook leads yet.
                  </td>
                </tr>
              ) : (
                playbook.map((row) => (
                  <tr key={row.id} className="border-t border-line">
                    <td className="kpi px-3 py-2 whitespace-nowrap">{formatWhen(row.created_at)}</td>
                    <td className="px-3 py-2">{row.name}</td>
                    <td className="px-3 py-2">{row.email}</td>
                    <td className="px-3 py-2">{row.company}</td>
                    <td className="kpi px-3 py-2">{row.store_count}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default function AdminLeadsPage() {
  return (
    <main className="min-h-full bg-white">
      <Suspense fallback={<p className="px-4 py-16 text-sm text-muted">Loading inbox…</p>}>
        <AdminBody />
      </Suspense>
    </main>
  );
}

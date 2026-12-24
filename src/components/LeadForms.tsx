"use client";

import { FormEvent, useState, type ReactNode } from "react";
import { INTERESTS, TIMEFRAMES } from "@/lib/validation";

type Status = { kind: "idle" | "ok" | "error"; message: string };

async function postJson(url: string, body: Record<string, unknown>) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as { error?: string; redirect?: string };
  if (!response.ok) throw new Error(data.error || "Something went wrong. Try again.");
  return data;
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-obsidian">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-md border border-line bg-white px-3 py-2.5 text-sm text-obsidian outline-none ring-crimson/30 focus:ring-2";

export function PlaybookForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setStatus({ kind: "idle", message: "" });
    try {
      const data = await postJson("/api/playbook", {
        name: form.get("name"),
        email: form.get("email"),
        company: form.get("company"),
        storeCount: Number(form.get("storeCount")),
        website: form.get("website"),
      });
      setStatus({ kind: "ok", message: "Playbook unlocked. Opening the checklist." });
      window.location.href = data.redirect || "/playbook";
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "Try again." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <Field label="Name">
        <input className={inputClass} name="name" required maxLength={80} />
      </Field>
      <Field label="Work email">
        <input className={inputClass} name="email" type="email" required maxLength={120} />
      </Field>
      <Field label="Company">
        <input className={inputClass} name="company" required maxLength={120} />
      </Field>
      <Field label="Store count">
        <input className={inputClass} name="storeCount" type="number" min={1} max={500} required />
      </Field>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-crimson px-4 py-3 text-sm font-semibold text-white hover:bg-[#b91c1c] disabled:opacity-60"
      >
        {pending ? "Unlocking…" : "Get the Free 50-Point Audit Playbook"}
      </button>
      {status.kind !== "idle" ? (
        <p className={`text-sm ${status.kind === "error" ? "text-crimson" : "text-teal"}`}>{status.message}</p>
      ) : null}
    </form>
  );
}

export function WalkthroughForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setStatus({ kind: "idle", message: "" });
    try {
      await postJson("/api/walkthrough", {
        name: data.get("name"),
        email: data.get("email"),
        phone: data.get("phone"),
        company: data.get("company"),
        storeCount: Number(data.get("storeCount")),
        primaryInterest: data.get("primaryInterest"),
        preferredTimeframe: data.get("preferredTimeframe"),
        website: data.get("website"),
      });
      form.reset();
      setStatus({
        kind: "ok",
        message: "Walkthrough request received. We will confirm a 15-minute time that fits your stores.",
      });
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "Try again." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <Field label="Name">
        <input className={inputClass} name="name" required maxLength={80} />
      </Field>
      <Field label="Work email">
        <input className={inputClass} name="email" type="email" required maxLength={120} />
      </Field>
      <Field label="Phone">
        <input className={inputClass} name="phone" type="tel" required maxLength={24} />
      </Field>
      <Field label="Company">
        <input className={inputClass} name="company" required maxLength={120} />
      </Field>
      <Field label="Store count">
        <input className={inputClass} name="storeCount" type="number" min={1} max={500} required />
      </Field>
      <Field label="Primary interest">
        <select className={inputClass} name="primaryInterest" required defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          {INTERESTS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field label="Preferred timeframe">
          <select className={inputClass} name="preferredTimeframe" required defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {TIMEFRAMES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-md bg-crimson px-4 py-3 text-sm font-semibold text-white hover:bg-[#b91c1c] disabled:opacity-60"
        >
          {pending ? "Sending…" : "Book a 15-Min Live Walkthrough"}
        </button>
        {status.kind !== "idle" ? (
          <p className={`mt-3 text-sm ${status.kind === "error" ? "text-crimson" : "text-teal"}`}>{status.message}</p>
        ) : null}
      </div>
    </form>
  );
}

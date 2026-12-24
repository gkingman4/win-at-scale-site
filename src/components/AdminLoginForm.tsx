"use client";

import { FormEvent, useState } from "react";

export function AdminLoginForm() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get("code") ?? "");
    setPending(true);
    setError("");
    const response = await fetch("/api/admin/session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code }),
    });
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    setPending(false);
    if (!response.ok) {
      setError(data.error || "Access denied.");
      return;
    }
    window.location.reload();
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid max-w-sm gap-3">
      <label className="block text-sm font-medium">
        Access code
        <input
          name="code"
          type="password"
          required
          className="mt-1.5 w-full rounded-md border border-line px-3 py-2.5 text-sm"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-obsidian px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Checking…" : "View leads"}
      </button>
      {error ? <p className="text-sm text-crimson">{error}</p> : null}
    </form>
  );
}

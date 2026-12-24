# Win at Scale

Public marketing and sales site for **Win at Scale** — The Multi-Unit Operating Platform. *All Locations. One Direction.*

This site is separate from the login-gated client portal at [https://winatscale.app](https://winatscale.app).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app listens on `0.0.0.0`.

Local lead capture writes to SQLite at `data/winatscale-leads.sqlite`. When `DATABASE_URL` is set, the same forms write to Postgres so published leads survive restarts.

## Lead inbox

`/admin/leads` is gated by `ADMIN_LEADS_CODE`. Locally, if that variable is unset, the server writes a one-time code to `data/.admin-leads-code`. Export CSV from the inbox after signing in.

## Checks

```bash
npm run lint
npm run build
```

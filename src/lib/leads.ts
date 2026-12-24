import { sql } from "@/lib/db";

export type PlaybookLead = {
  id: number;
  name: string;
  email: string;
  company: string;
  store_count: number;
  created_at: string;
};

export type WalkthroughLead = {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  store_count: number;
  primary_interest: string;
  preferred_timeframe: string;
  created_at: string;
};

export async function insertPlaybookLead(input: {
  name: string;
  email: string;
  company: string;
  storeCount: number;
}): Promise<void> {
  await sql(
    "insert into playbook_leads (name, email, company, store_count) values ($1, $2, $3, $4)",
    [input.name, input.email, input.company, input.storeCount],
  );
}

export async function insertWalkthroughLead(input: {
  name: string;
  email: string;
  phone: string;
  company: string;
  storeCount: number;
  primaryInterest: string;
  preferredTimeframe: string;
}): Promise<void> {
  await sql(
    `insert into walkthrough_leads
      (name, email, phone, company, store_count, primary_interest, preferred_timeframe)
     values ($1, $2, $3, $4, $5, $6, $7)`,
    [
      input.name,
      input.email,
      input.phone,
      input.company,
      input.storeCount,
      input.primaryInterest,
      input.preferredTimeframe,
    ],
  );
}

export async function listPlaybookLeads(): Promise<PlaybookLead[]> {
  return sql<PlaybookLead>(
    "select id, name, email, company, store_count, created_at from playbook_leads order by created_at desc, id desc",
  );
}

export async function listWalkthroughLeads(): Promise<WalkthroughLead[]> {
  return sql<WalkthroughLead>(
    `select id, name, email, phone, company, store_count, primary_interest, preferred_timeframe, created_at
     from walkthrough_leads order by created_at desc, id desc`,
  );
}

function csvCell(value: string | number): string {
  const text = String(value);
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

export async function leadsCsv(): Promise<string> {
  const playbook = await listPlaybookLeads();
  const walkthrough = await listWalkthroughLeads();
  const lines = [
    "type,id,name,email,phone,company,store_count,primary_interest,preferred_timeframe,created_at",
  ];
  for (const row of walkthrough) {
    lines.push(
      [
        "walkthrough",
        row.id,
        row.name,
        row.email,
        row.phone,
        row.company,
        row.store_count,
        row.primary_interest,
        row.preferred_timeframe,
        row.created_at,
      ]
        .map(csvCell)
        .join(","),
    );
  }
  for (const row of playbook) {
    lines.push(
      [
        "playbook",
        row.id,
        row.name,
        row.email,
        "",
        row.company,
        row.store_count,
        "",
        "",
        row.created_at,
      ]
        .map(csvCell)
        .join(","),
    );
  }
  return lines.join("\n") + "\n";
}

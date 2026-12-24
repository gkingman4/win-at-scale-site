const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\-.\s0-9]{7,24}$/;

export const INTERESTS = [
  "Audits Only",
  "Learn Only",
  "All-In Platform",
  "Founding Operator Rate",
  "Full ASL Member",
] as const;

export const TIMEFRAMES = [
  "This week",
  "Next week",
  "Next two weeks",
  "This month",
  "Just exploring",
] as const;

export type Interest = (typeof INTERESTS)[number];
export type Timeframe = (typeof TIMEFRAMES)[number];

function clip(value: unknown, max: number): string {
  return String(value ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, max);
}

export function parseStoreCount(value: unknown): number | null {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > 500) return null;
  return n;
}

export function parsePlaybookLead(body: Record<string, unknown>) {
  const name = clip(body.name, 80);
  const email = clip(body.email, 120).toLowerCase();
  const company = clip(body.company, 120);
  const storeCount = parseStoreCount(body.storeCount);
  if (name.length < 2) return { error: "Enter your name." };
  if (!EMAIL_RE.test(email)) return { error: "Enter a valid work email." };
  if (company.length < 2) return { error: "Enter your company name." };
  if (storeCount == null) return { error: "Enter a store count between 1 and 500." };
  return { data: { name, email, company, storeCount } };
}

export function parseWalkthroughLead(body: Record<string, unknown>) {
  const name = clip(body.name, 80);
  const email = clip(body.email, 120).toLowerCase();
  const phone = clip(body.phone, 24);
  const company = clip(body.company, 120);
  const storeCount = parseStoreCount(body.storeCount);
  const primaryInterest = clip(body.primaryInterest, 40);
  const preferredTimeframe = clip(body.preferredTimeframe, 40);
  if (name.length < 2) return { error: "Enter your name." };
  if (!EMAIL_RE.test(email)) return { error: "Enter a valid work email." };
  if (!PHONE_RE.test(phone)) return { error: "Enter a valid phone number." };
  if (company.length < 2) return { error: "Enter your company name." };
  if (storeCount == null) return { error: "Enter a store count between 1 and 500." };
  if (!INTERESTS.includes(primaryInterest as Interest)) {
    return { error: "Choose a primary interest." };
  }
  if (!TIMEFRAMES.includes(preferredTimeframe as Timeframe)) {
    return { error: "Choose a preferred timeframe." };
  }
  return {
    data: {
      name,
      email,
      phone,
      company,
      storeCount,
      primaryInterest,
      preferredTimeframe,
    },
  };
}

export function isHoneypotFilled(body: Record<string, unknown>): boolean {
  return clip(body.website, 200).length > 0;
}

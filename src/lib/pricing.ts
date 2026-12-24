export type PlanId = "single" | "allin" | "founding";

export const BENCHMARK_PER_STORE = 450;

export const PLANS: Record<
  PlanId,
  { label: string; perStore: number; minimum: number | null }
> = {
  single: { label: "Single Pillar", perStore: 129, minimum: 299 },
  allin: { label: "All-In Platform", perStore: 249, minimum: 499 },
  founding: { label: "Founding Operator", perStore: 199, minimum: null },
};

export function monthlyCost(plan: PlanId, stores: number): number {
  const count = Math.min(50, Math.max(1, Math.round(stores)));
  const spec = PLANS[plan];
  const raw = spec.perStore * count;
  return spec.minimum == null ? raw : Math.max(raw, spec.minimum);
}

export function benchmarkMonthly(stores: number): number {
  const count = Math.min(50, Math.max(1, Math.round(stores)));
  return BENCHMARK_PER_STORE * count;
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

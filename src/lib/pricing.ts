export type BillingCycle = 'monthly' | 'quarterly' | 'semiannual' | 'annual' | 'one_time' | 'custom';

export interface CostCalcInput {
  price: number;
  trafficGb: number | null;
  cycle: BillingCycle;
  /** True when traffic resets every month / 30 days across a multi-month cycle */
  resetsMonthly?: boolean;
  /** Node multiplier (default 1) */
  multiplier?: number;
}

export function getCycleMonths(cycle: BillingCycle, resetsMonthly = true): number {
  if (!resetsMonthly) return 1;
  switch (cycle) {
    case 'monthly':
      return 1;
    case 'quarterly':
      return 3;
    case 'semiannual':
      return 6;
    case 'annual':
      return 12;
    case 'one_time':
    case 'custom':
    default:
      return 1;
  }
}

export function getTotalCycleTraffic(
  trafficGb: number | null,
  cycle: BillingCycle,
  resetsMonthly = true,
  multiplier = 1
): number | null {
  if (trafficGb === null || !Number.isFinite(trafficGb) || trafficGb <= 0) return null;
  if (!Number.isFinite(multiplier) || multiplier <= 0) return null;
  const months = getCycleMonths(cycle, resetsMonthly);
  return (trafficGb * months) / multiplier;
}

export function calculateCostPerGb(input: CostCalcInput): number | null {
  const { price, trafficGb, cycle, resetsMonthly = true, multiplier = 1 } = input;
  if (!Number.isFinite(price) || price < 0) return null;
  const effectiveTotal = getTotalCycleTraffic(trafficGb, cycle, resetsMonthly, multiplier);
  if (effectiveTotal === null || effectiveTotal <= 0) return null;
  return price / effectiveTotal;
}

export function formatCostPerGb(
  price: number,
  trafficGb: number | null,
  cycle: BillingCycle = 'monthly',
  resetsMonthly = true,
  multiplier = 1
): string {
  const cost = calculateCostPerGb({ price, trafficGb, cycle, resetsMonthly, multiplier });
  if (cost === null || !Number.isFinite(cost)) return '—';
  return `¥${cost.toFixed(3)}/GB`;
}

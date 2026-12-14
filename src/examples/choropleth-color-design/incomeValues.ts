import { median } from 'd3-array';

export const validIncomes = (values: number[]) =>
  values.filter((value) => Number.isFinite(value) && value > 0);

export function divergingDomain(
  values: number[],
  [low, high]: [number, number],
): [number, number, number] {
  const mid = median(validIncomes(values)) ?? (low + high) / 2;
  return [Math.min(low, mid - 1), mid, Math.max(high, mid + 1)];
}

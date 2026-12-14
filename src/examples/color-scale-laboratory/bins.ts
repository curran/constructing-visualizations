import { bin, extent } from 'd3-array';
import { binCount } from './config.ts';

export interface ValueBin {
  x0: number;
  x1: number;
  count: number;
}

export function binValues(values: number[]): ValueBin[] {
  const finite = values.filter(Number.isFinite);
  if (!finite.length) return [];
  const [min, max] = extent(finite) as [number, number];
  const generator = bin<number, number>().thresholds(binCount);
  if (min === max) generator.domain([min - 0.5, max + 0.5]);
  const bins = generator(finite);
  return bins.map((b) => ({
    x0: b.x0 as number,
    x1: b.x1 as number,
    count: b.length,
  }));
}

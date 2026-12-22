import { scaleDiverging } from 'd3-scale';
import { interpolateRdBu } from 'd3-scale-chromatic';
import type { Scheme } from './Scheme';
import { incomeDomain } from './config.ts';
import { rampSwatches } from './swatches.ts';
import { divergingDomain } from './incomeValues.ts';

export function divergingScheme(values: number[]): Scheme {
  const [low, mid, high] = divergingDomain(values, incomeDomain);
  const color = scaleDiverging(interpolateRdBu)
    .domain([low, mid, high])
    .clamp(true);
  const ticks = [low, (low + mid) / 2, mid, (mid + high) / 2, high];
  const legend = rampSwatches(color, ticks);
  legend[2].label = `Median county: ${mid.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  })}`;
  return { color, legend };
}

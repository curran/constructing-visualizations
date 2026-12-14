import { scaleSequential } from 'd3-scale';
import type { Scheme } from './Scheme';
import { incomeDomain, incomeTicks } from './config.ts';
import { rampSwatches } from './swatches.ts';

export function sequentialScheme(interpolator: (t: number) => string): Scheme {
  const color = scaleSequential(interpolator).domain(incomeDomain).clamp(true);
  return { color, legend: rampSwatches(color, incomeTicks) };
}

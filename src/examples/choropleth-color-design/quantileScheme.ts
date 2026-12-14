import { scaleQuantile } from 'd3-scale';
import { schemeBlues } from 'd3-scale-chromatic';
import type { Scheme } from './Scheme';
import { validIncomes } from './incomeValues.ts';
import { quantileLegend } from './quantileLegend.ts';

export function quantileScheme(values: number[]): Scheme {
  const colors = schemeBlues[5];
  const scale = scaleQuantile<string>()
    .domain(validIncomes(values))
    .range(colors);
  const legend = quantileLegend(colors, scale.quantiles());
  return { color: scale, legend };
}

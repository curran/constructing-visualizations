import { max } from 'd3-array';
import { scaleBand, scaleLinear, scaleOrdinal } from 'd3-scale';
import { schemeTableau10 } from 'd3-scale-chromatic';
import type { Model } from './model.ts';

export const margin = { left: 85, right: 20, top: 100, bottom: 60 };
const { left, right, top, bottom } = margin;

export function makeScales(model: Model, width: number, height: number) {
  const x = scaleBand<string>()
    .domain(model.countries)
    .range([left, width - right])
    .padding(0.2);
  const withinCountry = scaleBand<string>()
    .domain(model.religionKeys)
    .range([0, x.bandwidth()])
    .padding(0.08);
  const y = scaleLinear()
    .domain([0, max(model.bars, (bar) => bar.high) ?? 0])
    .nice(5)
    .range([height - bottom, top]);
  const color = scaleOrdinal<string, string>()
    .domain(model.religionKeys)
    .range(schemeTableau10);
  return { x, y, color, withinCountry };
}
export type Scales = ReturnType<typeof makeScales>;

import { select } from 'd3-selection';
import type { CountyFill } from './countyFills';
import type { Interval } from './types';

const isInside = (value: number, [low, high]: Interval) =>
  value >= low && value <= high;

export function fillFor(
  { value, color, dimmed }: CountyFill,
  brushed: Interval | null,
) {
  const outside = brushed && value !== undefined && !isInside(value, brushed);
  return outside ? dimmed : color;
}

export function renderFills(
  layer: SVGGElement,
  fills: CountyFill[],
  brushed: Interval | null,
) {
  select(layer)
    .selectAll('path')
    .attr('fill', (_, i) => fillFor(fills[i], brushed));
}

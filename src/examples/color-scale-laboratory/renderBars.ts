import { select } from 'd3-selection';
import type { ValueBin } from './bins';
import { barGap } from './config';
import type { HistogramScales } from './histogramScales';

export function renderBars(
  group: SVGGElement,
  bins: ValueBin[],
  { x, y }: HistogramScales,
) {
  select(group)
    .selectAll('rect')
    .data(bins)
    .join('rect')
    .attr('x', (bin) => x(bin.x0) + barGap / 2)
    .attr('width', (bin) => x(bin.x1) - x(bin.x0) - barGap)
    .attr('y', (bin) => y(bin.count))
    .attr('height', (bin) => y(0) - y(bin.count))
    .attr('fill', 'white');
}

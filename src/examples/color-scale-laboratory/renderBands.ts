import { select } from 'd3-selection';
import type { ColorBand } from './ColorScale';
import { seamOverlap } from './config';
import { margin } from './histogramScales';
import type { HistogramScales } from './histogramScales';

export function renderBands(
  group: SVGGElement,
  bands: ColorBand[],
  { x, height }: HistogramScales,
) {
  select(group)
    .selectAll('rect')
    .data(bands)
    .join('rect')
    .attr('x', (band) => x(band.x0))
    .attr('width', (band) => x(band.x1) - x(band.x0) + seamOverlap)
    .attr('y', margin.top)
    .attr('height', height - margin.top - margin.bottom)
    .attr('fill', (band) => band.color);
}

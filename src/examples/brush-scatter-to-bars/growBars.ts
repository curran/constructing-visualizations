import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
import { easeLinear } from 'd3-ease';
import 'd3-transition';
import type { BarScales } from './useBarScales';
import { barColorValue, barXValue, barYValue } from './speciesDatum';
import type { SpeciesDatum } from './speciesDatum';
import { barDuration, barStaggerMaxDelay } from './config';

export interface BarGeometry extends BarScales {
  colorScale: ScaleOrdinal<string, string>;
}

export function growBars(
  rects: Selection<SVGRectElement, SpeciesDatum, SVGGElement, unknown>,
  { xScale, yScale, colorScale }: BarGeometry,
) {
  const delayPerItem = barStaggerMaxDelay / Math.max(rects.size(), 1);
  const baseline = yScale(0);
  const barTop = (d: SpeciesDatum) => yScale(barYValue(d));
  rects
    .transition('bars')
    .ease(easeLinear)
    .delay((_d, i) => i * delayPerItem)
    .duration(barDuration)
    .attr('x', (d) => xScale(barXValue(d)) ?? 0)
    .attr('y', barTop)
    .attr('width', xScale.bandwidth())
    .attr('height', (d) => Math.max(0, baseline - barTop(d)))
    .attr('fill', (d) => colorScale(barColorValue(d)));
}

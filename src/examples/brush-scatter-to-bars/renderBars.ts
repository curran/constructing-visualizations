import type { Selection } from 'd3-selection';
import 'd3-transition';
import { growBars, type BarGeometry } from './growBars';
import { barColorValue, barXValue, type SpeciesDatum } from './speciesDatum';
import { bindBarHover } from './bindBarHover';

export interface RenderBarsOptions extends BarGeometry {
  data: SpeciesDatum[];
  onHoverSpecies?: (species: string | null) => void;
}

export function renderBars(
  bars: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderBarsOptions,
) {
  const { data, xScale, yScale, colorScale, onHoverSpecies } = options;
  const rects = bars
    .selectAll<SVGRectElement, SpeciesDatum>('rect')
    .data(data, barXValue)
    .join((enter) =>
      enter
        .append('rect')
        .attr('x', (d) => xScale(barXValue(d)) ?? 0)
        .attr('y', yScale(0))
        .attr('height', 0)
        .attr('width', xScale.bandwidth())
        .attr('fill', (d) => colorScale(barColorValue(d))),
    );
  if (onHoverSpecies) bindBarHover(rects, onHoverSpecies);
  growBars(rects, options);
}

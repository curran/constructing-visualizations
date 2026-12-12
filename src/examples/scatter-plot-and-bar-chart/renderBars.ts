import type { Selection } from 'd3-selection';
import 'd3-transition';
import { growBars, type BarGeometry } from './growBars';
import { highlightOpacity } from './highlight';
import { barColorValue, barXValue, type SpeciesDatum } from './speciesDatum';
import { transitionDuration } from './config';

export interface RenderBarsOptions extends BarGeometry {
  data: SpeciesDatum[];
  hoveredSpecies: string | null;
  onHoverSpecies: (species: string | null) => void;
}

export function renderBars(
  bars: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderBarsOptions,
) {
  const { data, xScale, yScale, colorScale } = options;
  const { hoveredSpecies, onHoverSpecies } = options;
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
    )
    .attr('tabindex', 0)
    .attr('role', 'img')
    .classed('focus-visible:outline-2', true)
    .attr('aria-label', (d) => barColorValue(d))
    .on('focus', (_event, d) => onHoverSpecies(barColorValue(d)))
    .on('blur', () => onHoverSpecies(null))
    .on('pointerenter', (_event, d) => onHoverSpecies(barColorValue(d)))
    .on('pointerleave', function () {
      if (!this.matches(':focus')) onHoverSpecies(null);
    });

  growBars(rects, options);
  rects
    .transition('appearance')
    .duration(transitionDuration)
    .style('opacity', (d) =>
      highlightOpacity(barColorValue(d), hoveredSpecies),
    );
}

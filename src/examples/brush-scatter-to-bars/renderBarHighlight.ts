import type { Selection } from 'd3-selection';
import { easeLinear } from 'd3-ease';
import 'd3-transition';
import type { SpeciesDatum } from './speciesDatum';
import { barOpacity } from './focus';
import { transitionDuration } from './config';

export function renderBarHighlight(
  bars: Selection<SVGGElement, unknown, null, undefined>,
  hoveredSpecies: string | null,
  baseOpacity: number,
) {
  bars
    .selectAll<SVGRectElement, SpeciesDatum>('rect')
    .transition('appearance')
    .ease(easeLinear)
    .duration(transitionDuration)
    .style('opacity', (d) => barOpacity(d, hoveredSpecies, baseOpacity));
}

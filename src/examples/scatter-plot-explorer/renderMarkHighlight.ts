import type { Selection } from 'd3-selection';
import 'd3-transition';
import type { PenguinRow } from './PenguinRow';
import { markOpacityFor, markRadiusFor, type Hover } from './markAppearance';
import { transitionDuration } from './config';

export function renderMarkHighlight(
  marks: Selection<SVGGElement, unknown, null, undefined>,
  hover: Hover,
) {
  marks
    .selectAll<SVGCircleElement, PenguinRow>('circle')
    .transition('appearance')
    .duration(transitionDuration)
    .attr('r', (_d, i) => markRadiusFor(i, hover))
    .style('opacity', (d, i) => markOpacityFor(d, i, hover));
}

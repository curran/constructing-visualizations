import type { Selection } from 'd3-selection';
import { barColorValue, type SpeciesDatum } from './speciesDatum';

export function bindBarHover(
  rects: Selection<SVGRectElement, SpeciesDatum, SVGGElement, unknown>,
  onHoverSpecies: (species: string | null) => void,
) {
  rects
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
}

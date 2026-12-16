import type { Selection } from 'd3-selection';
import type { PenguinRow } from './PenguinRow';
import { markOpacity } from './focus';

export interface MarkHighlightOptions {
  hoveredSpecies: string | null;
  isSelected: (row: PenguinRow) => boolean;
}

export function renderMarkHighlight(
  marks: Selection<SVGGElement, unknown, null, undefined>,
  { hoveredSpecies, isSelected }: MarkHighlightOptions,
) {
  marks
    .selectAll<SVGCircleElement, PenguinRow>('circle')
    .style('opacity', (d) => markOpacity(d, isSelected, hoveredSpecies));
}

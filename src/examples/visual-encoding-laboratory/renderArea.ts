import { scaleSqrt } from 'd3-scale';
import type { CellOptions, CellsSelection } from './RenderCells';
import { markColor, markPadding, valueDomain } from './config.ts';

export function renderArea(
  selection: CellsSelection,
  { values, cellWidth, cellHeight }: CellOptions,
) {
  const maxRadius = Math.min(cellWidth, cellHeight) / 2 - markPadding;
  const radius = scaleSqrt().domain(valueDomain).range([0, maxRadius]);

  selection
    .selectAll('circle')
    .data(values)
    .join('circle')
    .attr('cx', (_, i) => (i + 0.5) * cellWidth)
    .attr('cy', cellHeight / 2)
    .attr('r', (value) => radius(value))
    .attr('fill', markColor);
}

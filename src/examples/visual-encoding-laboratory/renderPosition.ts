import { scaleLinear } from 'd3-scale';
import type { CellOptions, CellsSelection } from './RenderCells';
import { dotRadius, markColor, markPadding, valueDomain } from './config.ts';

export function renderPosition(
  selection: CellsSelection,
  { values, cellWidth, cellHeight }: CellOptions,
) {
  const y = scaleLinear()
    .domain(valueDomain)
    .range([cellHeight - markPadding, markPadding]);

  selection
    .selectAll('circle')
    .data(values)
    .join('circle')
    .attr('cx', (_, i) => (i + 0.5) * cellWidth)
    .attr('cy', (value) => y(value))
    .attr('r', dotRadius)
    .attr('fill', markColor);
}

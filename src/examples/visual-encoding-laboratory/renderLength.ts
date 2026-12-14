import { scaleLinear } from 'd3-scale';
import type { CellOptions, CellsSelection } from './RenderCells';
import { barFraction, markColor, markPadding, valueDomain } from './config.ts';

export function renderLength(
  selection: CellsSelection,
  { values, cellWidth, cellHeight }: CellOptions,
) {
  const length = scaleLinear()
    .domain(valueDomain)
    .range([0, cellHeight - 2 * markPadding]);
  const barWidth = cellWidth * barFraction;

  selection
    .selectAll('rect')
    .data(values)
    .join('rect')
    .attr('x', (_, i) => (i + 0.5) * cellWidth - barWidth / 2)
    .attr('y', (value) => cellHeight - markPadding - length(value))
    .attr('width', barWidth)
    .attr('height', (value) => length(value))
    .attr('fill', markColor);
}

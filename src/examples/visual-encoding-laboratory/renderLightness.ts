import { scaleSequential } from 'd3-scale';
import type { CellOptions, CellsSelection } from './RenderCells';
import { barFraction, markPadding, valueDomain } from './config.ts';

const interpolate = (t: number) => `hsl(212, 60%, ${94 - 65 * t}%)`;

export function renderLightness(
  selection: CellsSelection,
  { values, cellWidth, cellHeight }: CellOptions,
) {
  const lightness = scaleSequential(interpolate).domain(valueDomain);
  const width = cellWidth * barFraction;

  selection
    .selectAll('rect')
    .data(values)
    .join('rect')
    .attr('x', (_, i) => (i + 0.5) * cellWidth - width / 2)
    .attr('y', markPadding)
    .attr('width', width)
    .attr('height', cellHeight - 2 * markPadding)
    .attr('stroke', '#ccc')
    .attr('fill', (value) => lightness(value));
}

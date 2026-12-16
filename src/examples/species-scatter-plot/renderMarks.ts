import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import type { PenguinRow } from './PenguinRow';
import { speciesColor, speciesPath } from './speciesEncoding';

export interface RenderMarksOptions {
  data: PenguinRow[];
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
  xValue: (row: PenguinRow) => number;
  yValue: (row: PenguinRow) => number;
}

export function renderMarks(
  marks: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderMarksOptions,
) {
  const { data, xScale, yScale, xValue, yValue } = options;
  marks
    .selectAll<SVGPathElement, PenguinRow>('path')
    .data(data, (d) => d.id)
    .join('path')
    .attr('d', (d) => speciesPath(d.species))
    .attr('fill', (d) => speciesColor(d.species))
    .attr('transform', (d) => {
      const x = xScale(xValue(d)),
        y = yScale(yValue(d));
      return `translate(${x},${y})`;
    });
}

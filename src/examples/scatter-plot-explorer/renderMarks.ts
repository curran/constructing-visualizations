import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
import 'd3-transition';
import type { PenguinRow } from './PenguinRow';
import type { Placement } from './voronoiCells';
import {
  circleDuration,
  circleStaggerMaxDelay,
  colorValue,
} from './config';

export interface RenderMarksOptions extends Placement {
  data: PenguinRow[];
  colorScale: ScaleOrdinal<string, string>;
}

export function renderMarks(
  marks: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderMarksOptions,
) {
  const { data, xScale, yScale, colorScale, xValue, yValue } = options;
  const delayPerItem = circleStaggerMaxDelay / Math.max(data.length, 1);

  marks
    .selectAll<SVGCircleElement, PenguinRow>('circle')
    .data(data, (d) => d.id)
    .join('circle')
    .attr('fill', (d) => colorScale(colorValue(d)))
    .transition('position')
    .delay((_d, i) => i * delayPerItem)
    .duration(circleDuration)
    .attr('cx', (d) => xScale(xValue(d)))
    .attr('cy', (d) => yScale(yValue(d)));
}

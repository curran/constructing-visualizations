import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import 'd3-transition';
import type { PenguinRow } from './PenguinRow';
import { circleDuration, circleStaggerMaxDelay, markRadius } from './config';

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

  const delayPerItem = circleStaggerMaxDelay / Math.max(data.length, 1);

  marks
    .selectAll<SVGCircleElement, PenguinRow>('circle')
    .data(data, (d) => d.id)
    .join('circle')
    .transition()
    .delay((_d, i) => i * delayPerItem)
    .duration(circleDuration)
    .attr('cx', (d) => xScale(xValue(d)))
    .attr('cy', (d) => yScale(yValue(d)))
    .attr('r', markRadius);
}

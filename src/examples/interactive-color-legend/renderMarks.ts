import type { Selection } from 'd3-selection';
import type { ScaleLinear, ScaleOrdinal } from 'd3-scale';
import 'd3-transition';
import type { PenguinRow } from './PenguinRow';
import { colorValue, markRadius, xValue, yValue } from './config';
import { fadedOpacity, transitionDuration } from './legendConfig';

export interface RenderMarksOptions {
  data: PenguinRow[];
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
  colorScale: ScaleOrdinal<string, string>;
  hoveredSpecies: string | null;
}

export function renderMarks(
  marks: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderMarksOptions,
) {
  const { data, xScale, yScale, colorScale, hoveredSpecies } = options;
  const isFaded = (d: PenguinRow) =>
    hoveredSpecies !== null && colorValue(d) !== hoveredSpecies;

  marks
    .selectAll<SVGCircleElement, PenguinRow>('circle')
    .data(data, (d) => d.id)
    .join('circle')
    .attr('cx', (d) => xScale(xValue(d)))
    .attr('cy', (d) => yScale(yValue(d)))
    .attr('r', markRadius)
    .attr('fill', (d) => colorScale(colorValue(d)))
    .transition()
    .duration(transitionDuration)
    .style('opacity', (d) => (isFaded(d) ? fadedOpacity : 1));
}

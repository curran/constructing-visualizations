import { axisBottom, axisLeft } from 'd3-axis';
import type { Selection } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import 'd3-transition';
import { axisTransitionDelay, axisTransitionDuration } from './config';

export interface RenderScatterAxesOptions {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
}

export function renderScatterAxes(
  axes: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderScatterAxesOptions,
) {
  const { xScale, yScale } = options;

  axes
    .select<SVGGElement>('g.x-axis')
    .transition()
    .delay(axisTransitionDelay)
    .duration(axisTransitionDuration)
    .call(axisBottom(xScale))
    .attr('font-size', 12);

  axes
    .select<SVGGElement>('g.y-axis')
    .transition()
    .delay(axisTransitionDelay)
    .duration(axisTransitionDuration)
    .call(axisLeft(yScale))
    .attr('font-size', 12);
}

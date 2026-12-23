import { axisBottom, axisLeft } from 'd3-axis';
import type { Selection } from 'd3-selection';
import type { ScaleBand, ScaleLinear } from 'd3-scale';
import 'd3-transition';
import { axisTransitionDelay, axisTransitionDuration } from './config';

export interface RenderAxesOptions {
  xScale: ScaleBand<string>;
  yScale: ScaleLinear<number, number>;
  yTickFormat: (value: number) => string;
}

export function renderAxes(
  axes: Selection<SVGGElement, unknown, null, undefined>,
  options: RenderAxesOptions,
) {
  const { xScale, yScale, yTickFormat } = options;

  axes
    .select<SVGGElement>('g.x-axis')
    .transition()
    .delay(axisTransitionDelay)
    .duration(axisTransitionDuration)
    .call(axisBottom(xScale).tickSizeOuter(0))
    .attr('font-size', 12);

  axes
    .select<SVGGElement>('g.y-axis')
    .transition()
    .delay(axisTransitionDelay)
    .duration(axisTransitionDuration)
    .call(axisLeft(yScale).tickFormat((value) => yTickFormat(Number(value))))
    .attr('font-size', 12);
}

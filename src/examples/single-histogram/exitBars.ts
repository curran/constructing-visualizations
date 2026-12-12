import 'd3-transition';
import { easeLinear } from 'd3-ease';
import type { Selection } from 'd3-selection';
import type { HistogramBin } from './binAccessors';
import { transitionDuration } from './config';

export function exitBars(
  exit: Selection<SVGRectElement, HistogramBin, SVGGElement, unknown>,
  baseline: number,
) {
  return exit
    .classed('exiting', true)
    .raise()
    .on('pointerenter', null)
    .on('pointerleave', null)
    .transition('bars')
    .ease(easeLinear)
    .duration(transitionDuration)
    .attr('y', baseline)
    .attr('height', 0)
    .remove();
}

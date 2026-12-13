import { select } from 'd3-selection';
import type { Dimensions } from './useDimensions';

export function renderLabel(
  node: SVGGElement,
  name: string,
  [x, y]: [number, number],
  index: number,
  { width, height }: Dimensions,
) {
  const group = select(node);
  const left = false;
  const tx = left ? 12 : width - 12;
  const ty = height * (0.86 + index * 0.05);
  const size = Math.min(15, width / 24, height / 15);

  group.selectAll('line').data([name]).join('line')
    .attr('x1', x).attr('y1', y)
    .attr('x2', tx).attr('y2', ty)
    .attr('stroke', '#333');

  group.selectAll('circle').data([name]).join('circle')
    .attr('cx', x).attr('cy', y).attr('r', 4)
    .attr('fill', '#111').attr('stroke', 'white');

  group.selectAll('text').data([name]).join('text')
    .attr('x', tx).attr('y', ty)
    .attr('dominant-baseline', 'middle')
    .attr('text-anchor', left ? 'start' : 'end')
    .attr('font-size', size)
    .attr('paint-order', 'stroke').attr('stroke', 'white')
    .attr('stroke-width', 4).text(name);
}

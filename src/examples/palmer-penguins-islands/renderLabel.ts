import { select } from 'd3-selection';
import type { Dimensions } from './useDimensions';
import { labelPlacement, labelPosition } from './labelLayout';

export function renderLabel(
  node: SVGGElement,
  name: string,
  point: [number, number],
  index: number,
  dimensions: Dimensions,
) {
  const [x, y] = point;
  const group = select(node);
  const placement = labelPlacement(index);
  const size = Math.min(15, dimensions.width / 24, dimensions.height / 15);

  // Join in paint order: leader line, point, then text.
  const line = group.selectAll('line').data([name]).join('line');
  group
    .selectAll('circle')
    .data([name])
    .join('circle')
    .attr('cx', x)
    .attr('cy', y)
    .attr('r', 4)
    .attr('fill', '#111')
    .attr('stroke', 'white');
  const text = group
    .selectAll<SVGTextElement, string>('text')
    .data([name])
    .join('text')
    .attr('dominant-baseline', 'middle')
    .attr('text-anchor', placement.anchor)
    .attr('font-size', size)
    .attr('paint-order', 'stroke')
    .attr('stroke', 'white')
    .attr('stroke-width', 4)
    .text(name);

  const textWidth = text.node()?.getComputedTextLength() ?? 0;
  const position = labelPosition(point, dimensions, placement, size, textWidth);
  text.attr('x', position.tx).attr('y', position.ty);
  line
    .attr('x1', x)
    .attr('y1', y)
    .attr('x2', position.endX)
    .attr('y2', position.ty)
    .attr('stroke', '#333');
}

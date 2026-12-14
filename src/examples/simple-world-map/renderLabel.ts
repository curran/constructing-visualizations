import { select } from 'd3-selection';
import type { Dimensions } from './useDimensions';

// Where the label sits relative to its point, in pixels: up and to the
// right, over the ocean beside the Antarctic Peninsula.
const offset: [number, number] = [36, -26];
// The space between the end of the leader line and the text.
const gap = 4;
// How far the label stays inside the edges of the drawing.
const pad = 8;

export function renderLabel(
  node: SVGGElement,
  name: string,
  [x, y]: [number, number],
  { width, height }: Dimensions,
) {
  const group = select(node);
  const size = Math.min(15, width / 24, height / 15);

  // Join all three marks first, so the line stays beneath the circle and
  // the circle beneath the text.
  const line = group.selectAll('line').data([name]).join('line');
  group.selectAll('circle').data([name]).join('circle')
    .attr('cx', x).attr('cy', y).attr('r', 4)
    .attr('fill', '#111').attr('stroke', 'white');
  const text = group.selectAll<SVGTextElement, string>('text')
    .data([name]).join('text')
    .attr('dominant-baseline', 'middle')
    .attr('text-anchor', 'start')
    .attr('font-size', size)
    .attr('paint-order', 'stroke').attr('stroke', 'white')
    .attr('stroke-width', 4).text(name);

  // Measure the text so that the whole label stays inside the drawing.
  const textWidth = text.node()?.getComputedTextLength() ?? 0;
  const tx = Math.max(pad, Math.min(x + offset[0], width - pad - textWidth));
  const ty = Math.max(
    pad + size / 2,
    Math.min(y + offset[1], height - pad - size / 2),
  );
  text.attr('x', tx).attr('y', ty);

  // The line runs from the point and stops just before the first letter.
  line.attr('x1', x).attr('y1', y)
    .attr('x2', tx - gap).attr('y2', ty)
    .attr('stroke', '#333');
}

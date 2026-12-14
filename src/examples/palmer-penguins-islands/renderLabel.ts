import { select } from 'd3-selection';
import type { Dimensions } from './useDimensions';

interface Placement {
  dx: number;
  dy: number;
  anchor: 'start' | 'end';
}

// Where each label sits relative to its point, in pixels, in the order of
// `sites`: Dream, Torgersen, Palmer Station, Biscoe. Each label points
// toward open water and away from the others. Torgersen and Palmer Station
// are close together, so their labels go to opposite sides.
const placements: Placement[] = [
  { dx: -28, dy: -30, anchor: 'end' },
  { dx: -28, dy: 34, anchor: 'end' },
  { dx: 28, dy: -30, anchor: 'start' },
  { dx: 28, dy: 30, anchor: 'start' },
];
// The space between the end of the leader line and the text.
const gap = 4;
// How far a label stays inside the edges of the drawing.
const pad = 8;

export function renderLabel(
  node: SVGGElement,
  name: string,
  [x, y]: [number, number],
  index: number,
  { width, height }: Dimensions,
) {
  const group = select(node);
  const { dx, dy, anchor } = placements[index] ?? placements[3];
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
    .attr('text-anchor', anchor)
    .attr('font-size', size)
    .attr('paint-order', 'stroke').attr('stroke', 'white')
    .attr('stroke-width', 4).text(name);

  // Measure the text so that the whole label stays inside the drawing.
  // An end-anchored label extends to the left of tx, a start-anchored one
  // to the right.
  const textWidth = text.node()?.getComputedTextLength() ?? 0;
  const [low, high] = anchor === 'end'
    ? [pad + textWidth, width - pad]
    : [pad, width - pad - textWidth];
  const tx = Math.max(low, Math.min(x + dx, high));
  const ty = Math.max(
    pad + size / 2,
    Math.min(y + dy, height - pad - size / 2),
  );
  text.attr('x', tx).attr('y', ty);

  // The line runs from the point and stops just short of the nearer end of
  // the text.
  const endX = anchor === 'end' ? tx + gap : tx - gap;
  line.attr('x1', x).attr('y1', y)
    .attr('x2', endX).attr('y2', ty)
    .attr('stroke', '#333');
}

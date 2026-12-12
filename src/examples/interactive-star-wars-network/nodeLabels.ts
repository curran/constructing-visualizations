import type { Selection } from 'd3-selection';
import type { NetworkNode } from './network';

// Name the characters with the most scenes so the drawing can be read in
// print. The rest are found by the titles of their circles.
const labeledCount = 6;
const labelGap = 4;

export function renderNodeLabels(
  group: Selection<SVGGElement, unknown, null, undefined>,
  nodes: NetworkNode[],
  radius: (scenes: number) => number,
) {
  const largest = [...nodes]
    .sort((a, b) => b.scenes - a.scenes)
    .slice(0, labeledCount);
  const labels = group
    .selectAll<SVGTextElement, NetworkNode>('text')
    .data(largest, (node) => node.id)
    .join('text')
    .attr('font-size', 11)
    .attr('font-family', 'sans-serif')
    .attr('dy', '0.32em')
    .attr('paint-order', 'stroke')
    .attr('stroke', 'white')
    .attr('stroke-width', 3)
    .attr('pointer-events', 'none')
    .attr('aria-hidden', 'true')
    .text((node) => node.id);
  return () =>
    labels
      .attr('x', (node) => node.x + radius(node.scenes) + labelGap)
      .attr('y', (node) => node.y);
}

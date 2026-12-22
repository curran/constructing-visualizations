import type { Selection } from 'd3-selection';
import type { NetworkNode } from './network';
import { labelPlacement } from './labelPlacement';

const labeledCount = 8;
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
    .attr('font-size', 12)
    .attr('font-family', 'sans-serif')
    .attr('dy', '0.32em')
    .attr('paint-order', 'stroke')
    .attr('stroke', 'white')
    .attr('stroke-width', 3)
    .attr('pointer-events', 'none')
    .attr('aria-hidden', 'true')
    .text((node) => node.id);
  return () => {
    const spots = new Map(
      largest.map((node) => [
        node,
        labelPlacement(node, nodes, radius, labelGap),
      ]),
    );
    labels
      .attr('text-anchor', (node) => spots.get(node)!.anchor)
      .attr('x', (node) => spots.get(node)!.x)
      .attr('y', (node) => spots.get(node)!.y);
  };
}

import type { Selection } from 'd3-selection';
import type { NetworkNode } from './network';
import { labelSide } from './labelSide';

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
    const sides = new Map(
      largest.map((node) => [node, labelSide(node, nodes, radius, labelGap)]),
    );
    labels
      .attr('text-anchor', (node) => (sides.get(node)! < 0 ? 'end' : 'start'))
      .attr('x', (node) => {
        const offset = radius(node.scenes) + labelGap;
        return node.x + sides.get(node)! * offset;
      })
      .attr('y', (node) => node.y);
  };
}

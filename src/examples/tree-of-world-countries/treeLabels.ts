import type { HierarchyPointNode } from 'd3-hierarchy';
import type { Selection } from 'd3-selection';
import 'd3-transition';
import type { Row } from './useHierarchyDataset';

type Group = Selection<SVGGElement, unknown, null, undefined>;
type Point = HierarchyPointNode<Row>;
type Position = (node: Point) => number;

const isLabeled = (node: Point) => node.depth <= 1 && !!node.children;

export function drawLabels(
  group: Group,
  root: Point,
  { x, y }: { x: Position; y: Position },
  duration: number,
  radial: boolean,
) {
  const outward = (node: Point) => radial && node.depth > 0;
  const side = (node: Point) => {
    const sine = outward(node) ? Math.sin(node.x) : 0;
    return Math.abs(sine) < 0.3 ? 0 : Math.sign(sine);
  };
  const dx = (node: Point) => (outward(node) ? 7 * Math.sin(node.x) : 0);
  const dy = (node: Point) =>
    outward(node) ? 3 - 9 * Math.cos(node.x) : -6;
  group
    .selectAll<SVGTextElement, Point>('text')
    .data(root.descendants().filter(isLabeled), (node) => node.data.m49_code)
    .join('text')
    .attr('text-anchor', (node) =>
      side(node) < 0 ? 'end' : side(node) > 0 ? 'start' : 'middle',
    )
    .attr('paint-order', 'stroke')
    .attr('stroke', 'white')
    .attr('stroke-width', 3)
    .interrupt()
    .transition()
    .duration(duration)
    .attr('x', (node) => x(node) + dx(node))
    .attr('y', (node) => y(node) + dy(node))
    .attr('font-size', 10)
    .text((node) => node.data.name);
}

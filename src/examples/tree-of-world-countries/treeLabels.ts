import type { HierarchyPointNode } from 'd3-hierarchy';
import type { Selection } from 'd3-selection';
import 'd3-transition';
import type { Row } from './useHierarchyDataset';

type Group = Selection<SVGGElement, unknown, null, undefined>;
type Point = HierarchyPointNode<Row>;
type Position = (node: Point) => number;

// The World and its regions. Leaves directly under the World (Antarctica,
// Taiwan) sit side by side, and their centered labels would overlap.
const isLabeled = (node: Point) => node.depth <= 1 && !!node.children;

export function drawLabels(
  group: Group,
  root: Point,
  { x, y }: { x: Position; y: Position },
  duration: number,
) {
  group
    .selectAll<SVGTextElement, Point>('text')
    .data(root.descendants().filter(isLabeled), (node) => node.data.m49_code)
    .join('text')
    .interrupt()
    .transition()
    .duration(duration)
    .attr('x', x)
    .attr('y', (node) => y(node) - 6)
    .attr('font-size', 10)
    .attr('text-anchor', 'middle')
    .text((node) => node.data.name);
}

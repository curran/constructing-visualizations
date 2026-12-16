import type { HierarchyPointNode } from 'd3-hierarchy';
import type { Selection } from 'd3-selection';
import { minLabelSpacing, type Row } from './dendrogram';

type Point = HierarchyPointNode<Row>;
type Group = Selection<SVGGElement, unknown, null, undefined>;

export function renderLabels(group: Group, root: Point, leafSpacing: number) {
  group
    .selectAll<SVGTextElement, Point>('text.group')
    .data(
      root.descendants().filter((node) => node.children && node.depth > 0),
      (node) => node.data.m49_code,
    )
    .join('text')
    .attr('class', 'group')
    .attr('x', (node) => node.y - 5)
    .attr('y', (node) => node.x - 5)
    .attr('text-anchor', 'end')
    .attr('font-size', 12)
    .attr('fill', '#333')
    .text((node) => node.data.name);
  const leafLabels = leafSpacing >= minLabelSpacing ? root.leaves() : [];
  group
    .selectAll<SVGTextElement, Point>('text.leaf')
    .data(leafLabels, (node) => node.data.m49_code)
    .join('text')
    .attr('class', 'leaf')
    .attr('x', (node) => node.y + 6)
    .attr('y', (node) => node.x)
    .attr('dy', '0.32em')
    .attr('font-size', 12)
    .text((node) => node.data.name);
}

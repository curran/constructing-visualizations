import type { HierarchyPointLink, HierarchyPointNode } from 'd3-hierarchy';
import { select } from 'd3-selection';
import { ancestry, labelWidth, type Row } from './dendrogram';
import { renderLabels } from './dendrogramLabels';

export const margin = { top: 16, right: labelWidth, bottom: 16, left: 16 };
const linkColor = '#7f8b96';
const nodeColor = '#000';
const leafColor = '#000';

const elbow = (link: HierarchyPointLink<Row>) =>
  `M${link.source.y},${link.source.x}V${link.target.x}H${link.target.y}`;

export function renderDendrogram(
  layer: SVGGElement,
  root: HierarchyPointNode<Row>,
  leafSpacing: number,
) {
  const group = select(layer).attr(
    'transform',
    `translate(${margin.left},${margin.top})`,
  );
  group
    .selectAll<SVGPathElement, HierarchyPointLink<Row>>('path')
    .data(root.links(), (link) => link.target.data.m49_code)
    .join('path')
    .attr('d', elbow)
    .attr('fill', 'none')
    .attr('stroke', linkColor);
  const nodes = group
    .selectAll<SVGCircleElement, HierarchyPointNode<Row>>('circle')
    .data(root.descendants(), (node) => node.data.m49_code)
    .join('circle')
    .attr('cx', (node) => node.y)
    .attr('cy', (node) => node.x)
    .attr('r', (node) => (node.children ? 3 : 2))
    .attr('fill', (node) => (node.children ? nodeColor : leafColor));
  nodes
    .selectAll('title')
    .data((node) => [ancestry(node)])
    .join('title')
    .text((text) => text);
  renderLabels(group, root, leafSpacing);
}

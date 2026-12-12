import type { Selection } from 'd3-selection';
import type { Circle } from './labelGeometry';
import { placeCircleLabels, type LabelPlacement } from './placeCircleLabels';

export type { Circle } from './labelGeometry';
type Group = Selection<SVGGElement, unknown, null, undefined>;

const fontSize = 11;
const weight = (node: Circle) => (node.depth === 1 ? 'bold' : 'normal');

// Measures labels with a temporary text element so placement uses the
// actual rendered font rather than a per-character estimate.
function placeMeasuredLabels(group: Group, nodes: Circle[]) {
  const probe = group.append('text').attr('font-size', fontSize);
  const placements = placeCircleLabels(nodes, (node) => {
    probe.attr('font-weight', weight(node)).text(node.data.name);
    return (probe.node() as SVGTextElement).getComputedTextLength();
  });
  probe.remove();
  return placements;
}

export function renderCircleLabels(group: Group, nodes: Circle[]) {
  group
    .selectAll<SVGTextElement, LabelPlacement>('text')
    .data(placeMeasuredLabels(group, nodes), (label) => label.node.data.id)
    .join('text')
    .attr('x', (label) => label.node.x)
    .attr('y', (label) => label.y)
    .attr('text-anchor', 'middle')
    .attr('dominant-baseline', 'middle')
    .attr('font-size', fontSize)
    .attr('font-weight', (label) => weight(label.node))
    .attr('pointer-events', 'none')
    .attr('fill', '#111')
    .attr('stroke', '#fff')
    .attr('stroke-width', 3)
    .attr('stroke-linejoin', 'round')
    .attr('paint-order', 'stroke')
    .text((label) => label.node.data.name);
}

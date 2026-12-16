import type { HierarchyPointLink, HierarchyPointNode } from 'd3-hierarchy';
import type { Selection } from 'd3-selection';
import 'd3-transition';
import type { Row } from './useHierarchyDataset';

type Group = Selection<SVGGElement, unknown, null, undefined>;
type Link = HierarchyPointLink<Row>;

export function drawLinks(
  group: Group,
  root: HierarchyPointNode<Row>,
  curve: (link: Link) => string,
  duration: number,
) {
  group
    .selectAll<SVGPathElement, Link>('path')
    .data(root.links(), (link) => link.target.data.m49_code)
    .join('path')
    .interrupt()
    .transition()
    .duration(duration)
    .attr('d', curve)
    .attr('fill', 'none')
    .attr('stroke', '#7f8b96');
}

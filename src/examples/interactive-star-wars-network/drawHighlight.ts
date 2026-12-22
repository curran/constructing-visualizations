import type { Selection } from 'd3-selection';
import type { NetworkLink, NetworkNode } from './network';

const activeColor = '#d95f02';

export interface HighlightState {
  hovered: string | null;
  focused: string | null;
}
type Circles = Selection<SVGCircleElement, NetworkNode, SVGGElement, unknown>;
type Lines = Selection<SVGLineElement, NetworkLink, SVGGElement, unknown>;

export function drawHighlight(
  circles: Circles,
  lines: Lines,
  adjacency: Map<string, Map<string, number>>,
  { hovered, focused }: HighlightState,
) {
  const active = hovered ?? focused;
  const neighbors = active === null ? undefined : adjacency.get(active);
  circles
    .attr('opacity', (d) =>
      active === null || d.id === active || neighbors?.has(d.id) ? 1 : 0.15,
    )
    .attr('stroke', (d) => (d.id === active ? activeColor : 'none'))
    .attr('stroke-width', 4);
  lines.attr('stroke-opacity', (d) =>
    active === null || d.source.id === active || d.target.id === active
      ? 0.6
      : 0.08,
  );
}

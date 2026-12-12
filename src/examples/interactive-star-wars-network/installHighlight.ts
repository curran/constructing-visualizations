import { select } from 'd3-selection';
import { buildAdjacency, nodeLabel } from './adjacency';
import { drawHighlight, type HighlightState } from './drawHighlight';
import type { createNetwork, NetworkNode, NetworkLink } from './network';

export function installHighlight(
  layer: SVGGElement,
  network: ReturnType<typeof createNetwork>,
) {
  const group = select(layer);
  const circles = group.selectAll<SVGCircleElement, NetworkNode>('circle');
  const lines = group.selectAll<SVGLineElement, NetworkLink>('line');
  const adjacency = buildAdjacency(network.nodes, network.links);
  const label = (node: NetworkNode) => nodeLabel(node, adjacency.get(node.id)!);
  const state: HighlightState = { hovered: null, focused: null };
  const draw = () => drawHighlight(circles, lines, adjacency, state);
  const set = (key: keyof HighlightState, id: string | null) => {
    state[key] = id;
    draw();
  };
  circles
    .attr('tabindex', 0)
    .attr('role', 'img')
    .attr('aria-label', label)
    .on('pointerenter.highlight', (_, d) => set('hovered', d.id))
    .on('pointerleave.highlight', () => set('hovered', null))
    .on('focus.highlight', (_, d) => set('focused', d.id))
    .on('blur.highlight', () => set('focused', null))
    .select<SVGTitleElement>('title')
    .text(label);
  const svg = select(layer.ownerSVGElement!);
  svg.on('keydown.highlight', (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    state.hovered = null;
    state.focused = null;
    draw();
  });
  draw();
  return () => {
    circles.on('.highlight', null);
    svg.on('.highlight', null);
  };
}

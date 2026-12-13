import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';

export interface LegendOptions {
  colorScale: ScaleOrdinal<string, string>;
  labels: Map<string, string>;
  hoveredActivity: string | null;
  setHoveredActivity: (key: string | null) => void;
}

export function renderColorLegend(
  group: Selection<SVGGElement, unknown, null, undefined>,
  options: LegendOptions,
) {
  const { colorScale, labels, hoveredActivity, setHoveredActivity } = options;
  const ticks = group
    .selectAll<SVGGElement, string>('g.tick')
    .data(colorScale.domain())
    .join((enter) => {
      const tick = enter.append('g').attr('class', 'tick');
      tick.append('circle');
      tick.append('text');
      return tick;
    })
    .attr('transform', (_d, i) => `translate(0, ${i * 30})`)
    .style('cursor', 'pointer')
    .style('user-select', 'none')
    .on('pointerenter', (_event, d) => setHoveredActivity(d))
    .on('pointerleave', () => setHoveredActivity(null))
    .attr('tabindex', 0)
    .on('focus', (_event, d) => setHoveredActivity(d))
    .on('blur', () => setHoveredActivity(null));

  ticks
    .select('circle')
    .attr('r', 7)
    .attr('fill', (d) => colorScale(d));
  ticks
    .select('text')
    .attr('x', 15)
    .attr('dy', '0.32em')
    .attr('font-size', 14)
    .attr('font-family', 'sans-serif')
    .text((d) => labels.get(d) ?? d);
  ticks
    .attr('aria-label', (d) => labels.get(d) ?? d)
    .style('opacity', (d) =>
      hoveredActivity === null || d === hoveredActivity ? 1 : 0.2,
    );
}

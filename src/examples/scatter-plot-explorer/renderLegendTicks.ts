import type { Selection } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
import {
  legendDotRadius,
  legendFontSize,
  legendTickPadding,
  legendTickSpacing,
} from './legendConfig';

export function renderLegendTicks(
  group: Selection<SVGGElement, unknown, null, undefined>,
  colorScale: ScaleOrdinal<string, string>,
  setHoveredSpecies: (species: string | null) => void,
) {
  const ticks = group
    .selectAll<SVGGElement, string>('g.tick')
    .data(colorScale.domain())
    .join((enter) => {
      const tick = enter.append('g').attr('class', 'tick');
      tick.append('circle');
      tick.append('text');
      return tick;
    })
    .attr('transform', (_d, i) => `translate(0, ${i * legendTickSpacing})`)
    .attr('tabindex', 0)
    .attr('aria-label', (d) => d)
    .on('focus', (_event, d) => setHoveredSpecies(d))
    .on('blur', () => setHoveredSpecies(null))
    .style('cursor', 'pointer')
    .style('user-select', 'none')
    .on('mouseover', (_event, d) => setHoveredSpecies(d))
    .on('mouseout', function () {
      if (!this.matches(':focus')) setHoveredSpecies(null);
    });

  ticks
    .select('circle')
    .attr('r', legendDotRadius)
    .attr('fill', (d) => colorScale(d));
  ticks
    .select('text')
    .attr('x', legendTickPadding)
    .attr('dy', '0.32em')
    .attr('font-size', legendFontSize)
    .attr('font-family', 'sans-serif')
    .text((d) => d);

  return ticks;
}

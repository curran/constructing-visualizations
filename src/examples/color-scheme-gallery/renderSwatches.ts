import type { Selection } from 'd3-selection';

export interface Swatch {
  color: string;
  label: string;
}

export function renderSwatches(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  { colors, width }: { colors: Swatch[]; width: number },
) {
  const step = width / colors.length;
  const groups = selection
    .selectAll<SVGGElement, Swatch>('g')
    .data(colors)
    .join((enter) => {
      const g = enter.append('g');
      g.append('rect');
      g.append('title');
      return g;
    })
    .attr('transform', (_, i) => `translate(${i * step},0)`);
  groups
    .select('rect')
    .attr('width', (_, i) => width - i * step)
    .attr('height', 20)
    .attr('fill', (d) => d.color);
  groups.select('title').text((d) => d.label);
}

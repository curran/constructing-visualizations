import { axisBottom } from 'd3-axis';
import { extent } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { area, type SeriesPoint } from 'd3-shape';
import { renderLabels } from './renderLabels';
import type { AnnualRevenue, MusicModel } from './musicModel';

export function renderMusic(
  marks: SVGGElement,
  labels: SVGGElement,
  axis: SVGGElement,
  { years, layers, color }: MusicModel,
  width: number,
  height: number,
) {
  const x = scaleLinear()
    .domain([years[0].year, years.at(-1)!.year])
    .range([16, width - 16]);
  const intervals = layers.flatMap((s) => s.flatMap((d) => [d[0], d[1]]));
  const [low, high] = extent(intervals);
  const y = scaleLinear()
    .domain([low ?? 0, high ?? 1])
    .range([height - 44, 12]);
  const shape = area<SeriesPoint<AnnualRevenue>>()
    .x((d) => x(d.data.year))
    .y0((d) => y(d[0]))
    .y1((d) => y(d[1]));
  select(axis)
    .attr('transform', `translate(0,${height - 32})`)
    .call(axisBottom(x).ticks(Math.max(2, Math.floor(width / 100)), 'd'));
  select(marks)
    .selectAll<SVGPathElement, MusicModel['layers'][number]>('path')
    .data(layers, (d) => d.key)
    .join('path')
    .attr('d', shape)
    .attr('fill', (d) => color(d.key))
    .attr('stroke', 'white')
    .attr('stroke-width', 0.5)
    .each(function (d) {
      select(this).selectAll('title').data([d.key]).join('title').text(String);
    });
  renderLabels(labels, layers, shape);
}

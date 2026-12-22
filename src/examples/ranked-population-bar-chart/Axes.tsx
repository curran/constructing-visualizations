import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { country } from './rankCountries.ts';
import type { Population } from './parsePopulation.ts';
import type { makeScales } from './makeScales.ts';

type Props = {
  scales: NonNullable<ReturnType<typeof makeScales>>;
  left: number;
  bottom: number;
  height: number;
  rows: Population[];
};

export function Axes({ scales, left, bottom, height, rows }: Props) {
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!xAxis.current || !yAxis.current) return;
    const format = scales.x.tickFormat(8, '~s');
    select(xAxis.current)
      .call(
        axisBottom(scales.x)
          .ticks(8)
          .tickFormat((value) =>
            Number(value) === 0 ? '0' : format(value).replace('G', 'B'),
          ),
      )
      .attr('font-size', 12);
    const names = new Map(rows.map((row) => [country(row), row.location]));
    select(yAxis.current)
      .call(
        axisLeft(scales.y)
          .tickSizeOuter(0)
          .tickFormat((code) => names.get(code) ?? code),
      )
      .attr('font-size', 12);
  }, [scales, rows]);
  return (
    <>
      <g
        ref={xAxis}
        className="x-axis"
        transform={`translate(0,${height - bottom})`}
      />
      <g ref={yAxis} className="y-axis" transform={`translate(${left},0)`} />
    </>
  );
}

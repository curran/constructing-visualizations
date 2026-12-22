import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import type { makeScales } from './scales.ts';

export function Axes({
  scales,
  left,
  bottom,
  height,
}: {
  scales: NonNullable<ReturnType<typeof makeScales>>;
  left: number;
  bottom: number;
  height: number;
}) {
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!xAxis.current || !yAxis.current) return;
    select(xAxis.current)
      .call(axisBottom(scales.x).tickSizeOuter(0))
      .attr('font-size', 12);
    const format = scales.y.tickFormat(8, '~s');
    select(yAxis.current)
      .call(
        axisLeft(scales.y)
          .ticks(8)
          .tickFormat((value) =>
            Number(value) === 0 ? '0' : format(value).replace('G', 'B'),
          ),
      )
      .attr('font-size', 12);
  }, [scales]);
  return (
    <g className="axes">
      <g
        ref={xAxis}
        className="x-axis"
        transform={`translate(0,${height - bottom})`}
      />
      <g ref={yAxis} className="y-axis" transform={`translate(${left},0)`} />
    </g>
  );
}

import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { margin, type makeScales } from './scales';
const { left, bottom } = margin;

export function Axes({
  scales,
  height,
}: {
  scales: NonNullable<ReturnType<typeof makeScales>>;
  height: number;
}) {
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!xAxis.current || !yAxis.current) return;
    select(xAxis.current)
      .call(axisBottom(scales.x).ticks(5))
      .attr('font-size', 12);
    select(yAxis.current)
      .call(
        axisLeft(scales.y)
          .ticks(8)
          .tickFormat((value) => value + '%'),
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

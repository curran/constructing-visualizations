import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { margin, yAxisTicks } from './config';
import type { Scales } from './useHistogramScales';

interface Props {
  scales: Scales;
  width: number;
  height: number;
}

export function Axes({ scales, width, height }: Props) {
  const xAxisRef = useRef<SVGGElement>(null);
  const yAxisRef = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!xAxisRef.current || !yAxisRef.current) return;
    const { xScale, yScale } = scales;
    const xAxisTicks = width < 470 ? 5 : 7;
    select(xAxisRef.current)
      .call(axisBottom(xScale).ticks(xAxisTicks))
      .attr('font-size', 12);
    select(yAxisRef.current)
      .call(axisLeft(yScale).ticks(yAxisTicks))
      .attr('font-size', 12);
  }, [scales, width]);
  return (
    <>
      <g
        ref={xAxisRef}
        transform={'translate(0, ' + (height - margin.bottom) + ')'}
      />
      <g ref={yAxisRef} transform={'translate(' + margin.left + ', 0)'} />
    </>
  );
}

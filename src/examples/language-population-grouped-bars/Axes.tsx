import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { languageLabel } from './census.ts';
import { margin } from './config.ts';
import type { MarksProps } from './Marks.tsx';

export function Axes({
  scales,
  measure,
  height,
}: Pick<MarksProps, 'scales' | 'measure'> & { height: number }) {
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!xAxis.current || !yAxis.current) return;
    select(xAxis.current)
      .call(axisBottom(scales.x0).tickSizeOuter(0).tickFormat(languageLabel))
      .attr('font-size', 12);
    const axis = axisLeft(scales.y).ticks(
      measure === 'count' ? 10 : 5,
      measure === 'count' ? '~s' : '.0%',
    );
    if (measure === 'count') {
      const format = scales.y.tickFormat(10, '~s');
      axis.tickFormat((value) =>
        Number(value) === 0 ? '0' : format(value).replace('G', 'B'),
      );
    }
    select(yAxis.current).call(axis).attr('font-size', 12);
  }, [scales, measure]);
  return (
    <>
      <g
        ref={xAxis}
        className="x-axis"
        transform={`translate(0,${height - margin.bottom})`}
      />
      <g
        ref={yAxis}
        className="y-axis"
        transform={`translate(${margin.left},0)`}
      />
    </>
  );
}

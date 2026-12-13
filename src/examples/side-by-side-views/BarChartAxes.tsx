import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBarChartAxes } from './renderBarChartAxes';
import type { BarScales } from './useBarScales';
import { margin } from './config';

interface Props {
  scales: BarScales;
  height: number;
  yTickFormat: (value: number) => string;
}

export function BarChartAxes({ scales, height, yTickFormat }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderBarChartAxes(select(ref.current), { ...scales, yTickFormat });
  }, [scales, yTickFormat]);

  return (
    <g ref={ref} className="axes">
      <g
        className="x-axis"
        transform={`translate(0, ${height - margin.bottom})`}
      />
      <g className="y-axis" transform={`translate(${margin.left}, 0)`} />
    </g>
  );
}

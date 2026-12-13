import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderScatterAxes } from './renderScatterAxes';
import type { ScatterScales } from './useScatterScales';
import { margin } from './config';

interface Props {
  scales: ScatterScales;
  height: number;
}

export function ScatterAxes({ scales, height }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (ref.current) renderScatterAxes(select(ref.current), scales);
  }, [scales]);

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

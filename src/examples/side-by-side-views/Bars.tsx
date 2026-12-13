import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars, type RenderBarsOptions } from './renderBars';

export function Bars(props: RenderBarsOptions) {
  const { data, xScale, yScale, colorScale } = props;
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderBars(select(ref.current), {
      data,
      xScale,
      yScale,
      colorScale,
    });
  }, [data, xScale, yScale, colorScale]);

  return <g ref={ref} className="bars" />;
}

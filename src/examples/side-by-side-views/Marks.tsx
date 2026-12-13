import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks, type RenderMarksOptions } from './renderMarks';

export function Marks(props: RenderMarksOptions) {
  const { data, xScale, yScale, colorScale, xValue, yValue } = props;
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderMarks(select(ref.current), {
      data,
      xScale,
      yScale,
      colorScale,
      xValue,
      yValue,
    });
  }, [data, xScale, yScale, colorScale, xValue, yValue]);

  return <g ref={ref} className="marks" />;
}

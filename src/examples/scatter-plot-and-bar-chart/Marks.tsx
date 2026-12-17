import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks, type RenderMarksOptions } from './renderMarks';
import { highlightMarks } from './highlight';
import type { PenguinRow } from './PenguinRow';

interface Props extends RenderMarksOptions {
  hoveredSpecies: string | null;
}

export function Marks(props: Props) {
  const { data, xScale, yScale, colorScale, xValue, yValue } = props;
  const { hoveredSpecies } = props;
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

  useEffect(() => {
    if (!ref.current) return;
    const circles = select(ref.current).selectAll<SVGCircleElement, PenguinRow>(
      'circle',
    );
    highlightMarks(circles, hoveredSpecies);
  }, [data, hoveredSpecies]);

  return <g ref={ref} className="marks" />;
}

import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars, type RenderBarsOptions } from './renderBars';
import { highlightBars } from './highlight';
import type { SpeciesDatum } from './speciesDatum';

interface Props extends RenderBarsOptions {
  hoveredSpecies: string | null;
}

export function Bars(props: Props) {
  const { data, xScale, yScale, colorScale } = props;
  const { hoveredSpecies, onHoverSpecies } = props;
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    renderBars(select(ref.current), {
      data,
      xScale,
      yScale,
      colorScale,
      onHoverSpecies,
    });
  }, [data, xScale, yScale, colorScale, onHoverSpecies]);

  useEffect(() => {
    if (!ref.current) return;
    const rects = select(ref.current).selectAll<SVGRectElement, SpeciesDatum>(
      'rect',
    );
    highlightBars(rects, hoveredSpecies);
  }, [data, hoveredSpecies]);

  return <g ref={ref} className="bars" />;
}

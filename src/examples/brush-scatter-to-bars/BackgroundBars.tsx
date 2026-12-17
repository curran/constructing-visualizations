import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars } from './renderBars';
import { renderBarHighlight } from './renderBarHighlight';
import type { BarGeometry } from './growBars';
import type { SpeciesDatum } from './speciesDatum';
import { fadedOpacity } from './config';

interface Props extends BarGeometry {
  data: SpeciesDatum[];
}

export function BackgroundBars({ data, xScale, yScale, colorScale }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const group = select(ref.current);
    renderBars(group, { data, xScale, yScale, colorScale });
    renderBarHighlight(group, null, fadedOpacity);
  }, [data, xScale, yScale, colorScale]);

  return <g ref={ref} className="bars-background" pointerEvents="none" />;
}

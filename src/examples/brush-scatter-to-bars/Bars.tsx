import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars, type RenderBarsOptions } from './renderBars';
import { renderBarHighlight } from './renderBarHighlight';

interface Props extends RenderBarsOptions {
  hoveredSpecies?: string | null;
}

export function Bars(props: Props) {
  const { data, xScale, yScale, colorScale } = props;
  const { hoveredSpecies = null, onHoverSpecies } = props;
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
    renderBarHighlight(select(ref.current), hoveredSpecies, 1);
  }, [data, hoveredSpecies]);

  return <g ref={ref} className="bars" />;
}

import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks } from './renderMarks';
import { renderMarkHighlight } from './renderMarkHighlight';
import { useData } from './DataContext';
import { useInteraction } from './InteractionContext';
import type { PenguinRow } from './PenguinRow';
import type { Scales } from './useScales';

interface Props {
  data: PenguinRow[];
  scales: Scales;
}

export function Marks({ data, scales }: Props) {
  const { colorScale } = useData();
  const { xColumn, yColumn, hoveredSpecies, hoveredIndex } = useInteraction();
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!ref.current || !colorScale) return;
    renderMarks(select(ref.current), {
      data,
      ...scales,
      colorScale,
      xValue: xColumn.accessor,
      yValue: yColumn.accessor,
    });
  }, [data, scales, colorScale, xColumn, yColumn]);

  useEffect(() => {
    if (!ref.current) return;
    renderMarkHighlight(select(ref.current), { hoveredSpecies, hoveredIndex });
  }, [data, colorScale, hoveredSpecies, hoveredIndex]);

  return <g ref={ref} className="marks" />;
}

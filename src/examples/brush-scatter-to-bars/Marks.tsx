import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks, type RenderMarksOptions } from './renderMarks';
import {
  renderMarkHighlight,
  type MarkHighlightOptions,
} from './renderMarkHighlight';

type Props = RenderMarksOptions & MarkHighlightOptions;

export function Marks(props: Props) {
  const { data, xScale, yScale, colorScale, xValue, yValue } = props;
  const { hoveredSpecies, isSelected } = props;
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
    renderMarkHighlight(select(ref.current), { hoveredSpecies, isSelected });
  }, [data, hoveredSpecies, isSelected]);

  return <g ref={ref} className="marks" />;
}

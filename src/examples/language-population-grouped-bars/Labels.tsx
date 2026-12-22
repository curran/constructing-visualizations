import type { Measure } from './groupings.ts';
import { margin, axisLabelFontSize } from './config.ts';

interface Props {
  title: string;
  width: number;
  height: number;
  measure: Measure;
}

export function Labels({ title, width, height, measure }: Props) {
  const centerY = (height + margin.top - margin.bottom) / 2;
  return (
    <g className="labels">
      <text
        className="title"
        x={width / 2}
        y={margin.top / 2}
        textAnchor="middle"
        fontSize={20}
      >
        {title}
      </text>
      <text
        className="y-axis-label"
        transform={`translate(20,${centerY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        {measure === 'count' ? 'Population (persons)' : 'Share of group total'}
      </text>
      <text
        className="x-axis-label"
        x={(margin.left + width - margin.right) / 2}
        y={height - margin.bottom + 40}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        Language
      </text>
    </g>
  );
}

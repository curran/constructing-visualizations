import {
  margin,
  titleFontSize,
  axisLabelFontSize,
  xAxisLabelOffset,
  yAxisLabelOffset,
} from './config';

type Size = { width: number; height: number };
type Text = { title: string; xAxisLabel: string; yAxisLabel: string };

export function Labels(props: Size & Text) {
  const { width, height, title, xAxisLabel, yAxisLabel } = props;
  const plotCenterX = (margin.left + width - margin.right) / 2;
  const plotCenterY = (margin.top + height - margin.bottom) / 2;
  const labelX = margin.left - yAxisLabelOffset;
  return (
    <g className="labels">
      <text
        className="title"
        x={width / 2}
        y={margin.top / 2}
        textAnchor="middle"
        fontSize={titleFontSize}
      >
        {title}
      </text>
      <text
        className="x-axis-label"
        x={plotCenterX}
        y={height - margin.bottom + xAxisLabelOffset}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        {xAxisLabel}
      </text>
      <text
        className="y-axis-label"
        transform={`translate(${labelX}, ${plotCenterY}) rotate(-90)`}
        textAnchor="middle"
        fontSize={axisLabelFontSize}
      >
        {yAxisLabel}
      </text>
    </g>
  );
}

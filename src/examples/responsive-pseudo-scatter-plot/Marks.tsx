import { scaleLinear } from 'd3-scale';
import { data, ORIGINAL_WIDTH, ORIGINAL_HEIGHT, RADIUS } from './config';

interface Props {
  width: number;
  height: number;
}

export function Marks({ width, height }: Props) {
  const xScale = scaleLinear().domain([0, ORIGINAL_WIDTH]).range([0, width]);
  const yScale = scaleLinear().domain([0, ORIGINAL_HEIGHT]).range([0, height]);

  return (
    <g className="marks">
      {data.map((d, i) => (
        <circle key={i} cx={xScale(d.x)} cy={yScale(d.y)} r={RADIUS} />
      ))}
    </g>
  );
}

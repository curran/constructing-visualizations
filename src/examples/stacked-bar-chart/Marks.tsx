import type { Model } from './model.ts';
import type { makeScales } from './scales.ts';

export function Marks({
  model,
  scales,
}: {
  model: Model;
  scales: ReturnType<typeof makeScales>;
}) {
  const { x, y, color } = scales;
  return (
    <g className="marks">
      {model.bars.map((bar) => (
        <rect
          key={bar.group + ':' + bar.key}
          x={x(bar.group) ?? 0}
          width={x.bandwidth()}
          y={y(bar.high)}
          height={y(bar.low) - y(bar.high)}
          fill={color(bar.key)}
        />
      ))}
    </g>
  );
}

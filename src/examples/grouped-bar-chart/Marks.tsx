import type { Model } from './model.ts';
import type { Scales } from './scales.ts';

// A dashed outline, not a bar: there is no value to give it a height.
export const missingStyle = {
  fill: 'none',
  stroke: '#666',
  strokeDasharray: '2 2',
};

export function Marks({ model, scales }: { model: Model; scales: Scales }) {
  const { x, y, color, withinCountry } = scales;
  const left = (group: string, key: string) =>
    (x(group) ?? 0) + (withinCountry(key) ?? 0);
  return (
    <g className="marks">
      {model.bars.map((bar) => (
        <rect
          key={bar.group + ':' + bar.key}
          x={left(bar.group, bar.key)}
          width={withinCountry.bandwidth()}
          y={y(bar.high)}
          height={y(bar.low) - y(bar.high)}
          fill={color(bar.key)}
        />
      ))}
      {model.missing.map(({ group, key }) => (
        <rect
          key={group + ':' + key}
          x={left(group, key) + 0.5}
          width={Math.max(0, withinCountry.bandwidth() - 1)}
          y={y(0) - 8}
          height={8}
          {...missingStyle}
        />
      ))}
    </g>
  );
}

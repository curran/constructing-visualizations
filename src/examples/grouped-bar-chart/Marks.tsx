import type { Model } from './model.ts';
import type { Scales } from './scales.ts';

export function Marks({ model, scales }: { model: Model; scales: Scales }) {
  const { x, y, color, withinCountry } = scales;
  return (
    <g className="marks">
      {model.bars.map((bar) => (
        <rect
          key={bar.group + ':' + bar.key}
          x={(x(bar.group) ?? 0) + (withinCountry(bar.key) ?? 0)}
          width={withinCountry.bandwidth()}
          y={y(bar.high)}
          height={y(bar.low) - y(bar.high)}
          fill={color(bar.key)}
        />
      ))}
    </g>
  );
}

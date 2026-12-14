import type { Model } from './model.ts';
import type { Scales } from './scales.ts';

import { missingStyle } from './missingStyle.ts';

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

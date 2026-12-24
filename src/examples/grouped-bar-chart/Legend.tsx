import type { Model } from './model.ts';
import type { Scales } from './scales.ts';
import { margin } from './scales.ts';
import { missingStyle } from './missingStyle.ts';
const { left, right } = margin;

export function Legend({
  width,
  model,
  scales,
}: {
  width: number;
  model: Model | null;
  scales: Scales | null;
}) {
  if (!model) return null;
  const place = (i: number) => {
    const x = left + ((i % 4) * (width - left - right)) / 4;
    const y = 48 + Math.floor(i / 4) * 18;
    return `translate(${x},${y})`;
  };
  return (
    <>
      {model.religionKeys.map((key, i) => (
        <g key={key} transform={place(i)}>
          <rect width={10} height={10} fill={scales?.color(key)} />
          <text x={14} y={10} fontSize={10}>
            {key}
          </text>
        </g>
      ))}
      {model.missing.length > 0 && (
        <g transform={place(model.religionKeys.length)}>
          <rect x={0.5} y={0.5} width={9} height={9} {...missingStyle} />
          <text x={14} y={10} fontSize={10}>
            No usable row
          </text>
        </g>
      )}
    </>
  );
}

import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderSwatches, type Swatch } from './renderSwatches';

export function PaletteRow({
  name,
  colors,
  labels,
}: {
  name: string;
  colors: Swatch[];
  labels: string[];
}) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (ref.current)
      renderSwatches(select(ref.current), { colors, width: 560 });
  }, [colors]);
  return (
    <section className="mt-2">
      <h2 className="font-mono text-sm">{name}</h2>
      <svg
        viewBox="0 0 560 20"
        preserveAspectRatio="none"
        className="block w-full h-6"
        role="img"
        aria-label={name + ': ' + labels.join(', ')}
      >
        <g ref={ref} />
      </svg>
      <div className="flex justify-between text-xs" aria-hidden="true">
        {labels.map((label, i) => (
          <span key={i}>{label}</span>
        ))}
      </div>
    </section>
  );
}

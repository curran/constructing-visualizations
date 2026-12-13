import { useEffect, useRef } from 'react';
import { useDimensions } from './useDimensions';
import { useLand } from './useLand';
import { renderMap } from './renderMap';

export function PalmerPenguinsIslands() {
  const { ref, dimensions } = useDimensions();
  const { land, error } = useLand();
  const layer = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!land || !dimensions || !layer.current) return;
    if (dimensions.width < 20 || dimensions.height < 20) return;
    renderMap(layer.current, { land, dimensions });
  }, [land, dimensions]);

  return (
    <div ref={ref} className="relative w-full h-full">
      {error ? (
        <p role="alert">{error}</p>
      ) : land && dimensions ? (
        <svg
          role="img"
          aria-label="Dream, Torgersen and Biscoe islands near Palmer Station"
          width={dimensions.width}
          height={dimensions.height}
        >
          <g ref={layer} />
        </svg>
      ) : (
        <p>Loading coastlines…</p>
      )}
    </div>
  );
}

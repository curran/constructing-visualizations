import { useEffect, useRef, useState } from 'react';
import { useDimensions } from './useDimensions';
import { useDetail } from './useDetail';
import { useLand } from './useLand';
import { renderMap } from './renderMap';

export function PalmerPenguinsIslands() {
  const { ref, dimensions } = useDimensions();
  const { land: atlas, error } = useLand();
  const { detail, failure } = useDetail();
  const [detailed, setDetailed] = useState(true);
  const land = detailed ? detail : atlas;
  const layer = useRef<SVGGElement>(null);
  const width = Math.max(dimensions?.width ?? 0, 400);
  const h = Math.min(dimensions?.height ?? 0, width / 1.4);
  const height = Math.max(width / 2.2, h);

  useEffect(() => {
    if (!dimensions || !land || !layer.current) return;
    renderMap(layer.current, { land, dimensions: { width, height } });
  }, [land, width, height, dimensions]);
  return (
    <div ref={ref} className="relative w-full h-full">
      <label className="absolute right-2 top-1 bg-white px-1 text-xs">
        <input
          type="checkbox"
          checked={detailed}
          onChange={(event) => setDetailed(event.target.checked)}
        />{' '}
        SCAR detail
      </label>
      {error || failure ? (
        <p role="alert">{error || failure}</p>
      ) : land && dimensions ? (
        <svg
          viewBox={`0 0 ${width} ${height}`}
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

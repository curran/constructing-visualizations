import { Coverage } from './Coverage';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useCountyIncome } from './useCountyIncome';
import { useCountyGeometry } from './useCountyGeometry';
import { useDimensions } from './useDimensions';
import { incomeLookup } from './incomeLookup';
import { makePath } from './projection';
import { renderCounties } from './renderCounties';
import { createScheme } from './schemes';
import type { SchemeId } from './schemes';
import { ChoroplethColorView } from './ChoroplethColorView';
export function ChoroplethColorDesign() {
  const { data: geometry, error: geometryError } = useCountyGeometry();
  const { data: rows, error: incomeError } = useCountyIncome();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const [schemeId, setSchemeId] = useState<SchemeId>('diverging');
  const lookup = useMemo(() => rows && incomeLookup(rows), [rows]);
  const scheme = useMemo(
    () => (lookup?.size ? createScheme(schemeId, [...lookup.values()]) : null),
    [lookup, schemeId],
  );
  const path = useMemo(
    () => dimensions && makePath(geometry, dimensions.width, dimensions.height),
    [geometry, dimensions],
  );
  useEffect(() => {
    if (!geometry || !path || !lookup || !scheme || !layer.current) return;
    const { features } = geometry;
    const { color } = scheme;
    renderCounties(layer.current, { features, lookup, path, color });
  }, [geometry, lookup, path, scheme]);
  return (
    <div className="flex h-full flex-col">
      {geometry && rows && lookup && (
        <Coverage {...{ geometry, rows, lookup }} />
      )}
      <div className="relative min-h-0 flex-1">
    <ChoroplethColorView
          {...{ ref, layer, dimensions, scheme, schemeId, setSchemeId }}
          error={geometryError || incomeError}
          ready={path !== null && lookup !== null}
          empty={!!lookup && (!lookup.size || geometry?.features.length === 0)}
        />
      </div>
    </div>
  );
}

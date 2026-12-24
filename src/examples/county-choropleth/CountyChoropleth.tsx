import { Coverage } from './Coverage';
import { useEffect, useMemo, useRef } from 'react';
import { useCountyIncome } from './useCountyIncome';
import { useCountyGeometry } from './useCountyGeometry';
import { useDimensions } from './useDimensions';
import { countyId } from './geo';
import { makePath } from './projection';
import { incomeLookup } from './incomeLookup';
import { renderCounties } from './renderCounties';
import { CountyChoroplethView } from './CountyChoroplethView';
export function CountyChoropleth() {
  const { data: geometry, error: geometryError } = useCountyGeometry();
  const { data: rows, error: incomeError } = useCountyIncome();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const lookup = useMemo(() => rows && incomeLookup(rows), [rows]);
  const matched = useMemo(
    () =>
      geometry &&
      lookup &&
      geometry.features.filter((f) => lookup.has(countyId(f))).length,
    [geometry, lookup],
  );
  const path = useMemo(
    () => dimensions && makePath(geometry, dimensions.width, dimensions.height),
    [geometry, dimensions],
  );
  useEffect(() => {
    if (geometry && path && lookup && layer.current)
      renderCounties(layer.current, geometry.features, lookup, path);
  }, [geometry, lookup, path]);
  const error = geometryError || incomeError;
  return (
    <div className="flex h-full flex-col">
      {geometry && rows && lookup && (
        <Coverage {...{ geometry, rows, lookup }} />
      )}
      <div className="relative min-h-0 flex-1">
    <CountyChoroplethView
          {...{ geometry, dimensions, matched, error, layer, ref }}
          ready={path !== null}
        />
      </div>
    </div>
  );
}

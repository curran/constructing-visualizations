import { useEffect, useMemo, type RefObject } from 'react';
import type { GeoPath } from 'd3-geo';
import type { ColorScale } from './ColorScale';
import { countyFills } from './countyFills';
import type { Counties } from './geo';
import { renderCounties } from './renderCounties';
import { renderFills } from './renderFills';
import type { Interval } from './types';

interface Options {
  geometry: Counties | null;
  path: GeoPath | null;
  lookup: Map<string, number> | null;
  colorScale: ColorScale | null;
  brushed: Interval | null;
}

export function useCountyMarks(
  layer: RefObject<SVGGElement | null>,
  { geometry, path, lookup, colorScale, brushed }: Options,
) {
  const fills = useMemo(
    () =>
      geometry && lookup && colorScale
        ? countyFills(geometry.features, lookup, colorScale.color)
        : null,
    [geometry, lookup, colorScale],
  );

  useEffect(() => {
    if (!geometry || !path || !layer.current) return;
    renderCounties(layer.current, geometry.features, path);
  }, [layer, geometry, path]);

  useEffect(() => {
    if (!path || !fills || !layer.current) return;
    renderFills(layer.current, fills, brushed);
  }, [layer, path, fills, brushed]);
}

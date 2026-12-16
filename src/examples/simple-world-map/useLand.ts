import { useEffect, useState } from 'react';
import { json } from 'd3-fetch';
import { merge } from 'topojson-client';
import type {
  Topology,
  Polygon,
  MultiPolygon as Islands,
} from 'topojson-specification';
import type { MultiPolygon } from 'geojson';

type Atlas = Topology<{
  land: {
    type: 'GeometryCollection';
    geometries: (Polygon | Islands)[];
  };
}>;
const url =
  import.meta.env.BASE_URL + 'datasets/world-atlas/land-110m.json';

export function useLand() {
  const [land, setLand] = useState<MultiPolygon | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    json<Atlas>(url, { signal })
      .then((atlas) => {
        if (signal.aborted) return;
        if (!atlas?.objects.land) throw new Error('Missing land');
        setLand(merge(atlas, atlas.objects.land.geometries));
      })
      .catch((err) => {
        if (!signal.aborted) setError(String(err));
      });
    return () => controller.abort();
  }, []);

  return { land, error };
}

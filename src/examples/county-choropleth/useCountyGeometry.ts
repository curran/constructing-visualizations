import { useEffect, useState } from 'react';
import { json } from 'd3-fetch';
import { orientCounties, type Counties } from './geo';

const url =
  import.meta.env.BASE_URL +
  'datasets/us-county-geometry/geojson-counties-fips.json';

export function useCountyGeometry() {
  const [data, setData] = useState<Counties | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    json<Counties>(url, { signal: controller.signal })
      .then((geometry) => {
        if (!geometry) throw new Error('County geometry is missing');
        return orientCounties(geometry);
      })
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(String(err));
      });
    return () => controller.abort();
  }, []);
  return { data, error };
}

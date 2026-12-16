import { useEffect, useState } from 'react';
import { json } from 'd3-fetch';
import type { MultiPolygon } from 'geojson';

const url =
  import.meta.env.BASE_URL + 'datasets/world-atlas/palmer.json';

export function useDetail() {
  const [detail, setDetail] = useState<MultiPolygon | null>(null);
  const [failure, setFailure] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    json<MultiPolygon>(url, { signal })
      .then((data) => {
        if (!data?.coordinates.length) throw new Error('Missing inset');
        if (!signal.aborted) setDetail(data);
      })
      .catch((err) => {
        if (!signal.aborted) setFailure(String(err));
      });
    return () => controller.abort();
  }, []);

  return { detail, failure };
}

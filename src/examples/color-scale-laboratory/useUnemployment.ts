import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import { parseLausRow, type LausRow } from './lausRow';

const url = import.meta.env.BASE_URL + 'datasets/bls-laus/bls_laus_county.csv';

export function useUnemployment() {
  const [data, setData] = useState<LausRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    csv(url, { signal: controller.signal }, parseLausRow)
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

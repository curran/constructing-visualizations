import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import { parseCountyRow, type CountyRow } from './countyRow';
export { parseCountyRow, type CountyRow } from './countyRow';

const url =
  import.meta.env.BASE_URL + 'datasets/acs-5yr-county/acs_5yr_county.csv';

export function useCountyIncome() {
  const [data, setData] = useState<CountyRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    csv(url, { signal: controller.signal }, parseCountyRow)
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

import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import { parseRow, type Row } from './parseRow';
export type { Row } from './parseRow';

export function useHierarchyDataset() {
  const [data, setData] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    csv(
      import.meta.env.BASE_URL + 'datasets/un-m49/un_m49_hierarchy.csv',
      init,
      parseRow,
    )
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

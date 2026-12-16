import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import { parseReligionRow, type ReligionRow } from './parseReligionRow.ts';

export type { ReligionRow } from './parseReligionRow.ts';

export function useReligionDataset() {
  const [data, setData] = useState<ReligionRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    csv(
      import.meta.env.BASE_URL + 'datasets/pew-religion/pew_religion.csv',
      { signal: controller.signal },
      parseReligionRow,
    )
      .then((rows) => {
        if (!controller.signal.aborted) setData(rows);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(String(err));
      });
    return () => controller.abort();
  }, []);
  return { data, error };
}

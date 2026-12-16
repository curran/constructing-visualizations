import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import {
  parseLanguageCensusRow,
  type LanguageCensusRow,
} from './parseLanguageCensusRow.ts';

export function useLanguageCensusDataset() {
  const [data, setData] = useState<LanguageCensusRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    csv(
      import.meta.env.BASE_URL +
        'datasets/un-population-by-language/un_population_by_language.csv',
      { signal: controller.signal },
      parseLanguageCensusRow,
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

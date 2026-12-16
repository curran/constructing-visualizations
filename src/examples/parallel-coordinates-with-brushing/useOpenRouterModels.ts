import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import { parseModelRow, type ModelRow } from './openRouterModels';

export function useOpenRouterModels() {
  const [data, setData] = useState<ModelRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    csv(
      import.meta.env.BASE_URL +
        'datasets/openrouter-models/openrouter_models.csv',
      { signal: controller.signal },
      parseModelRow,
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

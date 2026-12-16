import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import { parseActivity, type Activity } from './parseActivity';
import { validateActivity } from './validateActivity';

export function useActivityDataset() {
  const [data, setData] = useState<Activity[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    csv(
      import.meta.env.BASE_URL + 'datasets/atus/atus_streamgraph.csv',
      init,
      parseActivity,
    )
      .then(validateActivity)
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

import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import {
  parseAcsRow,
  parseCdcRow,
  type AcsCounty,
  type CdcCounty,
} from './countyIndicators';

export function useCountyIndicatorsDataset() {
  const [data, setData] = useState<{
    acs: AcsCounty[];
    cdc: CdcCounty[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    Promise.all([
      csv(
        import.meta.env.BASE_URL + 'datasets/acs-5yr-county/acs_5yr_county.csv',
        init,
        parseAcsRow,
      ),
      csv(
        import.meta.env.BASE_URL + 'datasets/cdc-places/cdc_places.csv',
        init,
        parseCdcRow,
      ),
    ])
      .then(([acs, cdc]) => {
        if (!controller.signal.aborted) setData({ acs, cdc });
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(String(err));
      });
    return () => controller.abort();
  }, []);
  return { data, error };
}

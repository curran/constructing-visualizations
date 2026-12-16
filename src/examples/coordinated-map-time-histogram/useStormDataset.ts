import { useEffect, useState } from 'react';
import { csv, json } from 'd3-fetch';
import type { Counties } from './geo';

export interface Storm {
  begin_date: string;
  state: string;
  cz_name: string;
  event_type: string;
  magnitude_type: string;
  tor_f_scale: string;
  magnitude: number;
  injuries: number;
  deaths: number;
  property_damage: number;
  crop_damage: number;
}

export function parseStorm(row: Record<string, string>): Storm {
  return {
    begin_date: row.begin_date,
    state: row.state,
    cz_name: row.cz_name,
    event_type: row.event_type,
    magnitude_type: row.magnitude_type,
    tor_f_scale: row.tor_f_scale,
    magnitude: row.magnitude?.trim() ? Number(row.magnitude) : NaN,
    injuries: row.injuries?.trim() ? Number(row.injuries) : NaN,
    deaths: row.deaths?.trim() ? Number(row.deaths) : NaN,
    property_damage: row.property_damage?.trim()
      ? Number(row.property_damage)
      : NaN,
    crop_damage: row.crop_damage?.trim() ? Number(row.crop_damage) : NaN,
  };
}

interface Inputs {
  storms: Storm[];
  geometry: Counties;
  counties: Record<string, string>[];
}

export function useStormDataset() {
  const [data, setData] = useState<Inputs | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    Promise.all([
      csv(
        import.meta.env.BASE_URL +
          'datasets/noaa-storm-events/noaa_storm_events_2024.csv',
        init,
        parseStorm,
      ),
      json<Counties>(
        import.meta.env.BASE_URL +
          'datasets/us-county-geometry/geojson-counties-fips.json',
        init,
      ),
      csv(
        import.meta.env.BASE_URL + 'datasets/acs-5yr-county/acs_5yr_county.csv',
        init,
      ),
    ])
      .then(([storms, geometry, counties]) => {
        if (!geometry) throw new Error('County geometry is missing');
        return { storms, geometry, counties };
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

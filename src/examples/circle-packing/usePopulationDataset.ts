import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import {
  parsePopulation,
  type HierarchyRow,
  type Population,
} from './populationModel';

export function usePopulationDataset() {
  const [data, setData] = useState<{
    population: Population[];
    hierarchy: HierarchyRow[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    Promise.all([
      csv(
        import.meta.env.BASE_URL +
          'datasets/world-bank-population/world_bank_population.csv',
        init,
        parsePopulation,
      ),
      csv(
        import.meta.env.BASE_URL + 'datasets/un-m49/un_m49_hierarchy.csv',
        init,
      ),
    ])
      .then(([population, hierarchy]) => ({ population, hierarchy }))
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

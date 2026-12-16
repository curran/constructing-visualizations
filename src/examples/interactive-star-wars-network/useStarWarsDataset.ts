import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
import {
  parseCharacterRow,
  parseInteractionRow,
  type CharacterRow,
  type InteractionRow,
} from './parseRows';

interface Dataset {
  characters: CharacterRow[];
  interactions: InteractionRow[];
}

export function useStarWarsDataset() {
  const [data, setData] = useState<Dataset | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    const base = import.meta.env.BASE_URL;
    Promise.all([
      csv(
        base + 'datasets/starwars-social-network/starwars_nodes.csv',
        init,
        parseCharacterRow,
      ),
      csv(
        base + 'datasets/starwars-social-network/starwars_edges.csv',
        init,
        parseInteractionRow,
      ),
    ])
      .then(([characters, interactions]) => {
        if (!controller.signal.aborted) setData({ characters, interactions });
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(String(err));
      });
    return () => controller.abort();
  }, []);
  return { data, error };
}

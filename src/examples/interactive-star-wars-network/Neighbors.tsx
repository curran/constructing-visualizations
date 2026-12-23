import { useMemo, useState } from 'react';
import type { EpisodeGraph } from './starWarsNetwork';
import { networkData } from './networkData';
import { buildAdjacency } from './adjacency';

export function Neighbors({ graph }: { graph: EpisodeGraph }) {
  const [name, setName] = useState('LUKE');
  const adjacency = useMemo(() => {
    const { nodes, links } = networkData(graph.characters, graph.interactions);
    return buildAdjacency(nodes, links);
  }, [graph]);
  return (
    <div className="max-h-24 overflow-auto p-2 text-sm">
      <label>
        Shared scenes with{' '}
        <select value={name} onChange={(e) => setName(e.target.value)}>
          {[...adjacency.keys()].sort().map((id) => (
            <option key={id}>{id}</option>
          ))}
        </select>
      </label>{' '}
      <output>
        {[...(adjacency.get(name) ?? [])]
          .map(([id, count]) => id + ' (' + count + ')')
          .join(', ')}
      </output>
    </div>
  );
}

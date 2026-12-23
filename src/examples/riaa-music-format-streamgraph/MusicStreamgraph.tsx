import { useMemo } from 'react';
import { useDimensions } from './useDimensions';
import { useRevenueDataset } from './useRevenueDataset';
import { prepareMusic, groupColors } from './musicModel';
import { MusicStatus } from './MusicStatus';
import { MusicPlot } from './MusicPlot';

export function MusicStreamgraph() {
  const { data, error } = useRevenueDataset();
  const { ref, dimensions } = useDimensions();
  const model = useMemo(() => {
    try {
      return data && prepareMusic(data);
    } catch {
      return null;
    }
  }, [data]);
  return (
    <main className="flex h-full w-full flex-col overflow-y-auto p-3">
      <h2 className="font-semibold">U.S. recorded music revenue by format</h2>
      <p className="text-sm">
        1973–2019 · Inflation-adjusted U.S. dollars · RIAA
      </p>
      <ul className="flex flex-wrap gap-x-3 text-sm">
        {[...groupColors].map(([group, color]) => (
          <li key={group} className="flex items-center gap-1">
            <span className="size-3" style={{ backgroundColor: color }} />
            {group}
          </li>
        ))}
      </ul>
      <MusicStatus error={error} loaded={!!data} valid={!!model} />
      <div ref={ref} className="flex-1 min-h-[260px] w-full">
        {model && dimensions && dimensions.width >= 120 && (
          <MusicPlot {...{ model, dimensions }} />
        )}
      </div>
    </main>
  );
}

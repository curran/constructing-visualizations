import { useEffect, useMemo, useRef } from 'react';
import { runNetwork } from './runNetwork';
import { networkLabel } from './networkLabel';
import { episodeGraph } from './starWarsNetwork';
import { useDimensions } from './useDimensions';
import { useStarWarsDataset } from './useStarWarsDataset';
import { NetworkCredit } from './NetworkCredit';
import { NetworkProblems } from './NetworkProblems';
import { ResetButton } from './ResetButton';

export function ForceDirectedNetwork() {
  const { data, error } = useStarWarsDataset();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const reset = useRef<() => void>(() => {});
  const graph = useMemo(
    () => (data ? episodeGraph(data.characters, data.interactions) : null),
    [data],
  );
  useEffect(() => {
    if (!dimensions || !graph || !layer.current) return;
    const { width, height } = dimensions;
    if (width < 100 || height < 100) return;
    const running = runNetwork(layer.current, graph, width, height);
    reset.current = running.reset;
    return () => {
      reset.current = () => {};
      running.dispose();
    };
  }, [graph, dimensions]);
  return (
    <main className="flex flex-col w-full h-full">
      {error && <p role="alert">{error}</p>}
      <ResetButton onReset={() => reset.current()} />
      {graph && <NetworkProblems problems={graph.problems} />}
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg
          width={dimensions?.width}
          height={dimensions?.height}
          role="img"
          aria-label={networkLabel}
        >
          <g ref={layer} />
        </svg>
      </div>
      <NetworkCredit />
    </main>
  );
}

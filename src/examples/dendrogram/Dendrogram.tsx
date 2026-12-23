import { CountryFinder } from './CountryFinder';
import { useEffect, useRef } from 'react';
import { renderDendrogram } from './renderDendrogram';
import { useDendrogramLayout } from './useDendrogramLayout';
import { useDimensions } from './useDimensions';
import { useHierarchyDataset } from './useHierarchyDataset';

const summary = (count: number) =>
  `UN M49 geographic hierarchy as a dendrogram: ${count} ` +
  'countries and areas aligned at the right; hover a node for its ancestry.';
const label =
  'Dendrogram of the UN M49 hierarchy of world regions and countries';

export function Dendrogram() {
  const { data, error } = useHierarchyDataset();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const { model, leafCount, svgHeight, layout } = useDendrogramLayout(
    data,
    dimensions,
  );
  useEffect(() => {
    if (layout && layer.current)
      renderDendrogram(layer.current, layout.root, layout.leafSpacing);
  }, [layout]);
  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 text-sm">
        {model?.root ? summary(leafCount) : 'Loading hierarchy…'}
      </header>
      {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
      {data && <CountryFinder rows={data} />}
      <div ref={ref} className="relative flex-1 min-h-0 overflow-y-auto">
        <svg
          width={dimensions?.width}
          height={svgHeight ?? undefined}
          role="img"
          aria-label={label}
        >
          {layout && <g ref={layer} />}
        </svg>
      </div>
    </main>
  );
}

import { CountryFinder } from './CountryFinder';
import { useEffect, useRef } from 'react';
import { RegionKey } from './RegionKey';
import { renderCells } from './renderCells';
import { useDimensions } from './useDimensions';
import { usePopulationDataset } from './usePopulationDataset';
import { useTreemapRoot } from './useTreemapRoot';
import { rootLabel } from './treemapModel';

export function Treemap() {
  const { data, error } = usePopulationDataset();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const { model, root, color } = useTreemapRoot(data, dimensions);
  const regions = [...(model?.value?.regionTotals.keys() ?? [])].sort();
  useEffect(() => {
    if (root && layer.current) renderCells(layer.current, root, color);
  }, [root, color]);
  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 text-center text-xl">{rootLabel}</header>
      <RegionKey regions={regions} color={color} />
      {data && model?.value && (
        <CountryFinder rows={data.hierarchy} missing={model.value.missing} />
      )}
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={rootLabel + ', grouped by UN M49 region and subregion'}
        >
          {root && <g ref={layer} className="marks" />}
        </svg>
        {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
        {!data && !error && <p>Loading population…</p>}
      </div>
    </main>
  );
}

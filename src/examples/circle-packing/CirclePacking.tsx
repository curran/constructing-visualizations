import { CountryFinder } from './CountryFinder';
import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderCircles } from './renderCircles';
import { RegionKey } from './RegionKey';
import { useDimensions } from './useDimensions';
import { usePackedRoot } from './usePackedRoot';
import { usePopulationDataset } from './usePopulationDataset';
import { rootLabel } from './populationModel';

export function CirclePacking() {
  const { data, error } = usePopulationDataset();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const { model, root, color } = usePackedRoot(data, dimensions);
  const regions = [...(model?.value?.regionTotals.keys() ?? [])].sort();
  useEffect(() => {
    if (root && layer.current)
      renderCircles(select(layer.current), root, color);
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
          aria-label={rootLabel + ', packed by UN M49 region and subregion'}
        >
          {root && <g ref={layer} className="marks" />}
        </svg>
        {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
        {!data && !error && <p>Loading population…</p>}
      </div>
    </main>
  );
}

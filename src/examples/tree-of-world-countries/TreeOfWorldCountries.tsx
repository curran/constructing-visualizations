import { CountryFinder } from './CountryFinder';
import { useEffect, useRef, useState } from 'react';
import { useHierarchyDataset } from './useHierarchyDataset';
import type { Layout } from './treeLayout';
import { renderTree } from './renderTree';
import { useDimensions } from './useDimensions';
import { LayoutMenu } from './LayoutMenu';
import { useTreeLayout } from './useTreeLayout';

export function TreeOfWorldCountries() {
  const { data, error } = useHierarchyDataset();
  const [layout, setLayout] = useState<Layout>('cartesian');
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const { root, error: modelError } = useTreeLayout(data, layout, dimensions);

  useEffect(() => {
    if (!root || !layer.current || !dimensions) return;
    const { width, height } = dimensions;
    renderTree(layer.current, root, layout === 'radial', width, height);
  }, [root, layout, dimensions]);

  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 flex flex-wrap items-center gap-3">
        <span>
          World geographic hierarchy (M49); hover a node for its ancestry
        </span>
        <LayoutMenu layout={layout} onChange={setLayout} />
      </header>
      {data && <CountryFinder rows={data} />}
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={layout + ' tidy tree of world countries'}
        >
          {root && <g ref={layer} />}
        </svg>
        {(error || modelError) && <p role="alert">{error || modelError}</p>}
      </div>
    </main>
  );
}

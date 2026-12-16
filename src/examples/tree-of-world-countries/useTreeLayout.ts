import { useMemo } from 'react';
import { buildHierarchy, createTreeLayout, type Layout } from './treeLayout';
import type { Dimensions } from './useDimensions';
import type { Row } from './useHierarchyDataset';

export function useTreeLayout(
  data: Row[] | null,
  layout: Layout,
  dimensions: Dimensions | null,
) {
  const model = useMemo(() => {
    if (!data) return null;
    try {
      return { root: buildHierarchy(data), error: null };
    } catch (err) {
      return { root: null, error: String(err) };
    }
  }, [data]);
  const root = useMemo(() => {
    if (!dimensions || !model?.root) return null;
    const { width, height } = dimensions;
    if (width < 150 || height < 150) return null;
    return createTreeLayout(model.root, layout, width, height);
  }, [model, layout, dimensions]);
  return { root, error: model?.error ?? null };
}

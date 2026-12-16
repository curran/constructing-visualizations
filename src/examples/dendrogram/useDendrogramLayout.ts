import { useMemo } from 'react';
import { margin } from './renderDendrogram';
import {
  buildHierarchy,
  contentHeight,
  layoutDendrogram,
  type Row,
} from './dendrogram';
import type { Dimensions } from './useDimensions';

export function useDendrogramLayout(
  data: Row[] | null,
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
  const leafCount = model?.root?.leaves().length ?? 0;
  const svgHeight = dimensions && contentHeight(leafCount, dimensions.height);
  const layout = useMemo(() => {
    if (
      !model?.root ||
      !dimensions ||
      svgHeight === null ||
      dimensions.width <= margin.left + margin.right + 100 ||
      svgHeight <= margin.top + margin.bottom
    )
      return null;
    const breadth = svgHeight - margin.top - margin.bottom;
    return {
      root: layoutDendrogram(
        model.root,
        dimensions.width - margin.left - margin.right,
        breadth,
      ),
      leafSpacing: breadth / leafCount,
    };
  }, [model, dimensions, svgHeight, leafCount]);
  return { model, leafCount, svgHeight, layout };
}

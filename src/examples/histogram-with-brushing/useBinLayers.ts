import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { motionTiming, transitionName } from './transitions';
import { useBaselineLayer } from './useBaselineLayer';
import type { HistogramView } from './useHistogramScales';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import { useSelectedLayer } from './useSelectedLayer';

export function useBinLayers({ plot, bins, selected }: HistogramView) {
  const baselineLayer = useRef<SVGGElement>(null);
  const selectedLayer = useRef<SVGGElement>(null);
  const timing = motionTiming(usePrefersReducedMotion());
  useBaselineLayer(baselineLayer, plot, bins, timing);
  useSelectedLayer(selectedLayer, plot, selected, timing);

  useEffect(() => {
    const layers = [baselineLayer.current, selectedLayer.current];
    return () => {
      for (const layer of layers)
        if (layer) select(layer).selectAll('rect').interrupt(transitionName);
    };
  }, []);
  return { baselineLayer, selectedLayer };
}

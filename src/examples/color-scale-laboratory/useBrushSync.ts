import { useEffect, type RefObject } from 'react';
import { select } from 'd3-selection';
import type { HistogramScales } from './histogramScales';
import type { Interval } from './types';
import type { BrushState } from './useValueBrush';

// Move the brush to match the interval, unless the user is dragging it now.
// During a drag, the interval updates on the next animation frame.
export function useBrushSync(
  layer: RefObject<SVGGElement | null>,
  scales: HistogramScales,
  brushed: Interval | null,
  { behavior, dragging }: BrushState,
) {
  useEffect(() => {
    if (!layer.current || !behavior.current || dragging.current) return;
    const { x } = scales;
    const pixels: [number, number] | null = brushed
      ? [x(brushed[0]), x(brushed[1])]
      : null;
    behavior.current.move(select(layer.current), pixels);
  }, [layer, scales, brushed, behavior, dragging]);
}

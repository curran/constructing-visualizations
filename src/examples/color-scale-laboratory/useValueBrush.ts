import { useEffect, useRef, type RefObject } from 'react';
import { brushX, type BrushBehavior, type D3BrushEvent } from 'd3-brush';
import { select } from 'd3-selection';
import { margin, type HistogramScales } from './histogramScales';
import { throttle } from './throttle';
import type { Interval } from './types';

export function useValueBrush(
  layer: RefObject<SVGGElement | null>,
  scales: HistogramScales,
  onChange: (interval: Interval | null) => void,
) {
  const behavior = useRef<BrushBehavior<unknown> | null>(null);
  const dragging = useRef(false);
  const onChangeRef = useRef(onChange);
  useEffect(() => void (onChangeRef.current = onChange));

  useEffect(() => {
    if (!layer.current) return;
    const { x, width, height } = scales;
    const group = select(layer.current);
    const update = throttle((i: Interval | null) => onChangeRef.current(i));
    const brush = brushX<unknown>()
      .extent([
        [margin.left, margin.top],
        [width - margin.right, height - margin.bottom],
      ])
      .on('start brush end', (event: D3BrushEvent<unknown>) => {
        if (!event.sourceEvent) return;
        dragging.current = event.type !== 'end';
        const pixels = event.selection as [number, number] | null;
        const interval: Interval | null =
          pixels && [x.invert(pixels[0]), x.invert(pixels[1])];
        if (event.type === 'end') update.flush(interval);
        else update(interval);
      });
    behavior.current = brush;
    group.call(brush);
    return () => {
      update.cancel();
      dragging.current = false;
      behavior.current = null;
      group.on('.brush', null);
    };
  }, [layer, scales]);

  return { behavior, dragging };
}

export type BrushState = ReturnType<typeof useValueBrush>;

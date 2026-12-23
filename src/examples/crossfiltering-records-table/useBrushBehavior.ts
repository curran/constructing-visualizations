import { useEffect, useRef, type RefObject } from 'react';
import { brushX, type BrushBehavior, type D3BrushEvent } from 'd3-brush';
import { select } from 'd3-selection';
import type { Interval } from './config';
import { margin } from './plotStyle';
import type { Plot } from './useHistogramScales';

export function useBrushBehavior(
  brushLayer: RefObject<SVGGElement | null>,
  plot: Plot | null,
  size: { width: number; height: number },
  onInterval: (range: Interval | null) => void,
) {
  const { width, height } = size;
  const onIntervalRef = useRef(onInterval);
  useEffect(() => {
    onIntervalRef.current = onInterval;
  }, [onInterval]);
  const behaviorRef = useRef<BrushBehavior<unknown> | null>(null);
  useEffect(() => {
    if (!plot || !brushLayer.current) return;
    const layer = select(brushLayer.current);
    const behavior = brushX<unknown>()
      .extent([
        [margin.left, margin.top],
        [width - margin.right, height - margin.bottom],
      ])
      .on('brush end', (event: D3BrushEvent<unknown>) => {
        if (!event.sourceEvent) return;
        const pixels = event.selection as Interval | null;
        onIntervalRef.current(
          pixels ? [plot.x.invert(pixels[0]), plot.x.invert(pixels[1])] : null,
        );
      });
    behaviorRef.current = behavior;
    layer.call(behavior);
    layer
      .select('.selection')
      .attr('fill', '#60a5fa')
      .attr('fill-opacity', 0.12)
      .attr('stroke', '#2563eb');
    return () => {
      layer.on('.brush', null);
      behaviorRef.current = null;
    };
  }, [brushLayer, plot, width, height]);
  return behaviorRef;
}

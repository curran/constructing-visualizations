import type { Dimensions } from './useDimensions';
import { left, right, top, bottom } from './config';
import { useMemo, useState, type PointerEvent } from 'react';
import { pointer } from 'd3-selection';
import { makeGrid, type Grid, type Sample } from './grid';

type Hover = { grid: Grid; cell: number } | null;

export function useGridLookup(
  points: Sample[],
  dimensions: Dimensions | null,
  cellSize: number,
) {
  const [hover, setHover] = useState<Hover>(null);
  const grid = useMemo(() => {
    if (!dimensions) return null;
    const { width, height } = dimensions;
    return makeGrid(
      points,
      width - left - right,
      height - top - bottom,
      cellSize,
    );
  }, [points, dimensions, cellSize]);
  const cell = hover && hover.grid === grid ? hover.cell : null;
  return {
    sample: grid && cell !== null ? grid.sampleIn(cell) : null,
    onPointerMove: (event: PointerEvent<SVGRectElement>) => {
      if (!grid) return;
      const [x, y] = pointer(event.nativeEvent, event.currentTarget);
      const next = grid.cellAt(x, y);
      setHover((previous) =>
        next === null
          ? null
          : previous?.grid === grid && previous.cell === next
            ? previous
            : { grid, cell: next },
      );
    },
    onPointerLeave: () => setHover(null),
  };
}

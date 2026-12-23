import { useMemo } from 'react';
import { scaleLinear } from 'd3-scale';
import type { ScaleLinear } from 'd3-scale';
import type { Dimensions } from './useDimensions';
import type { PenguinRow } from './PenguinRow';
import { paddedExtent } from './paddedExtent';

export type Accessor = (row: PenguinRow) => number;

export interface UseScalesOptions {
  data: PenguinRow[] | null;
  dimensions: Dimensions | null;
  xValue: Accessor;
  yValue: Accessor;
}

export interface Scales {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
}

export function useScales({
  data,
  dimensions,
  xValue,
  yValue,
}: UseScalesOptions): Scales | null {
  return useMemo(() => {
    if (!data?.length || !dimensions) return null;
    const { width, height } = dimensions;

    const xScale = scaleLinear()
      .domain(paddedExtent(data, xValue))
      .nice()
      .range([0, width]);

    const yScale = scaleLinear()
      .domain(paddedExtent(data, yValue))
      .nice()
      .range([height, 0]);

    return { xScale, yScale };
  }, [data, dimensions, xValue, yValue]);
}

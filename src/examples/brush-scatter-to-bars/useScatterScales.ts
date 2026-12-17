import { useMemo } from 'react';
import { extent } from 'd3-array';
import { scaleLinear } from 'd3-scale';
import type { ScaleLinear } from 'd3-scale';
import type { Dimensions } from './useDimensions';
import type { Margin } from './margin';
import type { PenguinRow } from './PenguinRow';

type Accessor = (row: PenguinRow) => number;

export interface UseScatterScalesOptions {
  data: PenguinRow[] | null;
  dimensions: Dimensions | null;
  margin: Margin;
  xValue: Accessor;
  yValue: Accessor;
}

export interface ScatterScales {
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
}

export function useScatterScales({
  data,
  dimensions,
  margin,
  xValue,
  yValue,
}: UseScatterScalesOptions): ScatterScales | null {
  return useMemo(() => {
    if (!data?.length || !dimensions) return null;
    const { width, height } = dimensions;
    if (
      width <= margin.left + margin.right ||
      height <= margin.top + margin.bottom
    )
      return null;

    const xScale = scaleLinear()
      .domain(extent(data, xValue) as [number, number])
      .range([margin.left, width - margin.right]);

    const yScale = scaleLinear()
      .domain(extent(data, yValue) as [number, number])
      .range([height - margin.bottom, margin.top]);

    return { xScale, yScale };
  }, [data, dimensions, margin, xValue, yValue]);
}

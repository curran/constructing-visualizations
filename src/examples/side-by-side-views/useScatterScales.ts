import type { Dimensions } from './useDimensions';
import { useMemo } from 'react';
import { getDomains } from './getDomains';
import { scaleLinear } from 'd3-scale';
import type { ScaleLinear } from 'd3-scale';
import type { PenguinRow } from './PenguinRow';
import type { Margin } from './margin';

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
    if (!dimensions) return null;
    const { width, height } = dimensions;
    if (width <= margin.left + margin.right) return null;
    if (height <= margin.top + margin.bottom) return null;
    const domains = getDomains(data, xValue, yValue);
    if (!domains) return null;

    const xScale = scaleLinear()
      .domain(domains.xDomain)
      .range([margin.left, width - margin.right]);

    const yScale = scaleLinear()
      .domain(domains.yDomain)
      .range([height - margin.bottom, margin.top]);

    return { xScale, yScale };
  }, [data, dimensions, margin, xValue, yValue]);
}

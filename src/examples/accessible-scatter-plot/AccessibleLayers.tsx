import { useMemo } from 'react';
import { Delaunay } from 'd3-delaunay';
import { pointer } from 'd3-selection';
import { Axes } from './Axes';
import { Labels } from './Labels';
import { margin, xValue, yValue } from './config';
import type { PenguinRow } from './PenguinRow';
import type { Scales } from './useScales';
interface Props {
  rows: PenguinRow[];
  scales: Scales;
  width: number;
  height: number;
  index: number | null;
  setIndex: (i: number | null | ((i: number | null) => number | null)) => void;
}
export function AccessibleLayers(props: Props) {
  const { rows, scales, width, height, index, setIndex } = props;
  const { xScale, yScale } = scales;
  const sites = useMemo(
    () =>
      Delaunay.from(
        rows,
        (d) => xScale(xValue(d)),
        (d) => yScale(yValue(d)),
      ),
    [rows, xScale, yScale],
  );
  return (
    <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
      {rows.map((d, i) => (
        <circle
          key={i}
          cx={xScale(xValue(d))}
          cy={yScale(yValue(d))}
          r={i === index ? 8 : 3}
          fill={i === index ? 'white' : 'black'}
          stroke={i === index ? 'black' : 'none'}
          strokeWidth={i === index ? 4 : 2}
        />
      ))}
      <Axes scales={scales} height={height} />
      <Labels width={width} height={height} />
      <rect
        x={margin.left}
        y={margin.top}
        fill="transparent"
        width={width - margin.left - margin.right}
        height={height - margin.top - margin.bottom}
        pointerEvents="all"
        onPointerMove={(event) => {
          if (event.pointerType !== 'mouse' || !rows.length) return;
          const [x, y] = pointer(event, event.currentTarget.ownerSVGElement);
          setIndex(sites.find(x, y));
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setIndex(null);
        }}
        onPointerUp={(event) => {
          if (event.pointerType === 'mouse' || !rows.length) return;
          const [x, y] = pointer(event, event.currentTarget.ownerSVGElement);
          const next = sites.find(x, y);
          setIndex((i) => (i === next ? null : next));
        }}
        onPointerCancel={() => setIndex(null)}
      />
    </svg>
  );
}

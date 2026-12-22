import type { PointerEventHandler } from 'react';
import type { Sample } from './grid';
import { left, top } from './config';
import { GridOverlay } from './GridOverlay';

export function LookupLayer({
  points,
  width,
  height,
  cellSize,
  showOverlay,
  sample,
  onPointerMove,
  onPointerLeave,
}: {
  points: Sample[];
  width: number;
  height: number;
  cellSize: number;
  showOverlay: boolean;
  sample: Sample | null;
  onPointerMove: PointerEventHandler<SVGRectElement>;
  onPointerLeave: PointerEventHandler<SVGRectElement>;
}) {
  return (
    <g transform={`translate(${left},${top})`}>
      {showOverlay && <GridOverlay {...{ points, width, height, cellSize }} />}
      {sample && (
        <circle
          cx={sample.x}
          cy={sample.y}
          r={5}
          fill={sample.color}
          stroke="white"
          strokeWidth={2.5}
        />
      )}
      <rect
        data-testid="lookup-area"
        width={width}
        height={height}
        fill="transparent"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      />
    </g>
  );
}

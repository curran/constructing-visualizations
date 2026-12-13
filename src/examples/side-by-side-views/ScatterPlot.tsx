import type { ScaleOrdinal } from 'd3-scale';
import { useDimensions } from './useDimensions';
import { useScatterView } from './useScatterView';
import { Marks } from './Marks';
import { ScatterAxes } from './ScatterAxes';
import { Labels } from './Labels';
import { scatterTitle } from './config';
import type { NumericColumn } from './columns';
import type { PenguinRow } from './PenguinRow';

interface Props {
  data: PenguinRow[] | null;
  colorScale: ScaleOrdinal<string, string> | null;
  xColumn: NumericColumn;
  yColumn: NumericColumn;
}

export function ScatterPlot(props: Props) {
  const { data, colorScale, ...columns } = props;
  const { ref: divRef, dimensions } = useDimensions();
  const view = useScatterView({ data, dimensions, ...columns });
  const { filteredData, scales, ariaLabel, text, values } = view;

  return (
    <div ref={divRef} className="relative flex-1 min-w-0 min-h-0">
      <svg
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label={ariaLabel}
      >
        {filteredData && scales && colorScale && dimensions && (
          <>
            <Marks
              data={filteredData}
              {...scales}
              colorScale={colorScale}
              {...values}
            />
            <ScatterAxes scales={scales} height={dimensions.height} />
            <Labels {...dimensions} title={scatterTitle} {...text} />
          </>
        )}
      </svg>
    </div>
  );
}

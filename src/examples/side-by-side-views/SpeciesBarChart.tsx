import type { ScaleOrdinal } from 'd3-scale';
import { useDimensions } from './useDimensions';
import { useBarView } from './useBarView';
import { Bars } from './Bars';
import { BarChartAxes } from './BarChartAxes';
import { Labels } from './Labels';
import { barChartTitle } from './config';
import type { Measure } from './measures';
import type { PenguinRow } from './PenguinRow';

interface Props {
  data: PenguinRow[] | null;
  measure: Measure;
  colorScale: ScaleOrdinal<string, string> | null;
}

export function SpeciesBarChart(props: Props) {
  const { data, measure, colorScale } = props;
  const { ref: divRef, dimensions } = useDimensions();
  const view = useBarView({ data, dimensions, measure });
  const { aggregated, scales, ariaLabel, text } = view;

  return (
    <div ref={divRef} className="relative flex-1 min-w-0 min-h-0">
      <svg
        className="absolute inset-0 w-full h-full"
        role="group"
        aria-label={ariaLabel}
      >
        {aggregated && scales && colorScale && dimensions && (
          <>
            <Bars
              data={aggregated}
              {...scales}
              colorScale={colorScale}
            />
            <BarChartAxes
              scales={scales}
              height={dimensions.height}
              yTickFormat={measure.format}
            />
            <Labels {...dimensions} title={barChartTitle} {...text} />
          </>
        )}
      </svg>
    </div>
  );
}

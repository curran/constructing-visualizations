import { SiteCount } from './SiteCount';
import { SharedPoints } from './SharedPoints';
import { useState } from 'react';
import { useDimensions } from './useDimensions';
import { usePenguinScatter } from './usePenguinScatter';
import { useVoronoiToggle } from './useVoronoiToggle';
import { DataStatus } from './DataStatus';
import { ScatterLayers } from './ScatterLayers';
import { VoronoiOverlay } from './VoronoiOverlay';
import { Tooltip } from './Tooltip';
import { PenguinTooltipContent } from './PenguinTooltipContent';
import { xValue, yValue } from './config';
export function Tooltips() {
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error, filteredData, scales } = usePenguinScatter(dimensions);
  const showVoronoi = useVoronoiToggle();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const hoveredRow =
    hoveredIndex === null ? null : filteredData?.[hoveredIndex];
  return (
    <div ref={divRef} className="relative w-full h-full">
      <SharedPoints rows={filteredData} />
      <DataStatus data={data} error={error} />
      {dimensions && (
        <ScatterLayers
          data={filteredData}
          scales={scales}
          {...dimensions}
          hoveredIndex={hoveredIndex}
        >
          <VoronoiOverlay
            data={filteredData}
            scales={scales}
            {...dimensions}
            setHoveredIndex={setHoveredIndex}
            showVoronoi={showVoronoi}
          />
        </ScatterLayers>
      )}
      {hoveredRow && scales && (
        <Tooltip
          anchorRef={divRef}
          x={scales.xScale(xValue(hoveredRow))}
          y={scales.yScale(yValue(hoveredRow))}
        >
          <SiteCount rows={filteredData} row={hoveredRow} />
          <PenguinTooltipContent row={hoveredRow} />
        </Tooltip>
      )}
    </div>
  );
}

import { SiteCount } from './SiteCount';
import { SharedPoints } from './SharedPoints';
import { useState } from 'react';
import { useDimensions } from './useDimensions';
import { usePenguinScatter } from './usePenguinScatter';
import { useVoronoiToggle } from './useVoronoiToggle';
import { DataStatus } from './DataStatus';
import { ScatterLayers } from './ScatterLayers';
import { VoronoiOverlay } from './VoronoiOverlay';
import { Tooltip, type TooltipState } from './Tooltip';
import { getHoveredRow } from './getHoveredRow';
import { PenguinTooltipContent } from './PenguinTooltipContent';

export function VanillaTooltips() {
  const { ref: divRef, dimensions } = useDimensions();
  const { data, error, filteredData, scales } = usePenguinScatter(dimensions);
  const showVoronoi = useVoronoiToggle();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const hoveredIndex = tooltip?.index ?? null;
  const hoveredRow = getHoveredRow(tooltip, filteredData);

  return (
    <div ref={divRef} className="relative w-full h-full">
      <SharedPoints rows={filteredData} />
      <DataStatus data={data} error={error} />
      {dimensions && scales && (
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
            setTooltip={setTooltip}
            showVoronoi={showVoronoi}
          />
        </ScatterLayers>
      )}
      {tooltip && hoveredRow && (
        <Tooltip x={tooltip.x} y={tooltip.y}>
          <SiteCount rows={filteredData} row={hoveredRow} />
          <PenguinTooltipContent row={hoveredRow} />
        </Tooltip>
      )}
    </div>
  );
}

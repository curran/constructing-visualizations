import { useState } from 'react';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useColorScale } from './useColorScale';
import { useEncodingState } from './useEncodingState';
import { useMeasureState } from './useMeasureState';
import { useBrushSelection } from './useBrushSelection';
import { CoordinatedHeader } from './CoordinatedHeader';
import { DataStatus } from './DataStatus';
import { ScatterPlot } from './ScatterPlot';
import { SpeciesBarChart } from './SpeciesBarChart';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function BrushScatterToBars() {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const colorScale = useColorScale(data);
  const encoding = useEncodingState();
  const menu = useMeasureState();
  const brush = useBrushSelection(data, encoding);
  const [hoveredSpecies, setHoveredSpecies] = useState<string | null>(null);
  const shared = { data, colorScale, hoveredSpecies };
  const { xColumn, yColumn } = encoding;

  return (
    <div className="flex w-full h-full">
      <CoordinatedHeader {...encoding} {...menu} {...brush.setters} />
      <div className="relative flex flex-col flex-1 min-w-0">
        <DataStatus data={data} error={error} />
        <ScatterPlot
          {...shared}
          xColumn={xColumn}
          yColumn={yColumn}
          brushRange={brush.brushRange}
          onBrush={brush.onBrush}
        />
        <SpeciesBarChart
          {...shared}
          filteredData={brush.filteredData}
          measure={menu.measure}
          onHoverSpecies={setHoveredSpecies}
        />
      </div>
    </div>
  );
}

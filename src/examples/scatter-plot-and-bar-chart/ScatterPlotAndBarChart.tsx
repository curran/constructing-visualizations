import { useState } from 'react';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useColorScale } from './useColorScale';
import { useEncodingState } from './useEncodingState';
import { useMeasureState } from './useMeasureState';
import { CoordinatedHeader } from './CoordinatedHeader';
import { DataStatus } from './DataStatus';
import { ScatterPlot } from './ScatterPlot';
import { SpeciesBarChart } from './SpeciesBarChart';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function ScatterPlotAndBarChart() {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const colorScale = useColorScale(data);
  const encoding = useEncodingState();
  const menu = useMeasureState();

  const [hoveredSpecies, setHoveredSpecies] = useState<string | null>(null);
  const shared = { data, colorScale, hoveredSpecies };

  return (
    <div className="flex w-full h-full">
      <CoordinatedHeader {...encoding} {...menu} />

      <div className="relative flex flex-col flex-1 min-w-0">
        <DataStatus data={data} error={error} />
        <ScatterPlot
          {...shared}
          xColumn={encoding.xColumn}
          yColumn={encoding.yColumn}
        />
        <SpeciesBarChart
          {...shared}
          measure={menu.measure}
          onHoverSpecies={setHoveredSpecies}
        />
      </div>
    </div>
  );
}

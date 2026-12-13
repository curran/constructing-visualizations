import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { useColorScale } from './useColorScale';
import { getColumn, defaultXKey, defaultYKey } from './columns';
import { getMeasure, defaultMeasureKey } from './measures';
import { DataStatus } from './DataStatus';
import { ScatterPlot } from './ScatterPlot';
import { SpeciesBarChart } from './SpeciesBarChart';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function SideBySideViews() {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const colorScale = useColorScale(data);
  const shared = { data, colorScale };

  return (
    <div className="relative flex h-full w-full flex-col lg:flex-row">
      <DataStatus data={data} error={error} />
      <ScatterPlot
        {...shared}
        xColumn={getColumn(defaultXKey)}
        yColumn={getColumn(defaultYKey)}
      />
      <SpeciesBarChart {...shared} measure={getMeasure(defaultMeasureKey)} />
    </div>
  );
}

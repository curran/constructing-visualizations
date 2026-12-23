import { Preset } from './Preset';
import { clearButton } from './clearButton';
import { HistogramPanel } from './HistogramPanel';
import { attributes } from './config';
import { useFilters } from './useFilters';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { DataStatus } from './DataStatus';
const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';
const grid = 'grid grid-cols-1 sm:grid-cols-2 flex-1 min-h-[400px] gap-2';

export function CrossfilteredHistograms() {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  const controls = useFilters(data);
  const { filters, filteredData, change, clear } = controls;
  if (error || !data?.length || !filteredData) {
    return (
      <div className="relative h-full w-full">
        <DataStatus data={data} error={error} />
      </div>
    );
  }
  return (
    <main className="w-full h-full flex flex-col p-3 gap-2 overflow-auto">
      <header className="flex justify-between items-center">
        <h1 className="font-semibold">Crossfiltered Histograms</h1>
        <button className={clearButton} onClick={clear}>
          Clear filters
        </button>
      </header>
      <Preset count={filteredData.length} total={data.length} {...controls} />
      <div className={grid}>
        {attributes.map((attribute) => (
          <HistogramPanel
            key={attribute.key}
            attribute={attribute}
            data={data}
            filteredData={filteredData}
            interval={filters[attribute.key] ?? null}
            onChange={(range) => change(attribute.key, range)}
          />
        ))}
      </div>
    </main>
  );
}

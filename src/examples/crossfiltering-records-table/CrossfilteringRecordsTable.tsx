import { clearButton } from './clearButton';
import { HistogramPanel } from './HistogramPanel';
import { RecordsTable } from './RecordsTable';
import { attributes } from './config';
import { useFilters } from './useFilters';
import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import { DataStatus } from './DataStatus';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';
const grid = 'grid grid-cols-1 sm:grid-cols-2 ' +
  'flex-[2_1_0%] min-h-0 gap-2 overflow-auto';
export function CrossfilteringRecordsTable() {
  const { data, error } = useDataset(dataURL, parsePenguinRow);
  const { filters, filteredData, change, clear } = useFilters(data);
  if (error || !data?.length || !filteredData)
    return (
      <div className="relative h-full w-full">
        <DataStatus data={data} error={error} />
      </div>
    );
  return (
    <main className="w-full h-full flex flex-col p-3 gap-2 overflow-hidden">
      <header className="flex justify-between items-center">
        <h1 className="font-semibold">Crossfiltering with a Records Table</h1>
        <button className={clearButton} onClick={clear}>
          Clear filters
        </button>
      </header>
      <p>{filteredData.length} of {data.length} matching records</p>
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
      <RecordsTable filteredData={filteredData} />
    </main>
  );
}

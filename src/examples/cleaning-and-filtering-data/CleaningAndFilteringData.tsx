import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { DataStatus } from './DataStatus';
import { hasBillMeasurements } from './measurements';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function CleaningAndFilteringData() {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  if (!data?.length) return <DataStatus data={data} error={error} />;

  const filteredData = data.filter(hasBillMeasurements);
  const missing = data.length - filteredData.length;

  return (
    <div className="grid h-full place-items-center overflow-auto">
      <div className="text-xl leading-loose">
        <h2 className="font-bold">Palmer Penguins</h2>
        <p>All rows: {data.length}</p>
        <p>Both bill measurements: {filteredData.length}</p>
        <p>Missing one or both: {missing}</p>
      </div>
    </div>
  );
}

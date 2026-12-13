import { useDataset } from './useDataset';
import { parsePenguinRow } from './parsePenguinRow';
import type { PenguinRow } from './PenguinRow';
import { DataStatus } from './DataStatus';
import { summarize } from './summarize';

const dataURL =
  import.meta.env.BASE_URL + 'datasets/palmer-penguins/penguins.csv';

export function GroupingAndSummarizingData() {
  const { data, error } = useDataset<PenguinRow>(dataURL, parsePenguinRow);
  if (!data?.length) return <DataStatus data={data} error={error} />;

  const groups = summarize(data);

  return (
    <div className="grid h-full place-items-center overflow-auto">
      <table className="text-right text-lg border-separate border-spacing-3">
        <caption>Palmer Penguins</caption>
        <thead>
          <tr>
            <th>Species</th>
            <th>Rows</th>
            <th>Both bill measurements</th>
          </tr>
        </thead>
        <tbody>
          {groups.map(([species, counts]) => (
            <tr key={species}>
              <th scope="row">{species}</th>
              <td>{counts.total}</td>
              <td>{counts.measured}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

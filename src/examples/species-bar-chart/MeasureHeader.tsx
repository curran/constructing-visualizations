import { MeasureMenu } from './MeasureMenu';
import { measures } from './measures';

interface Props {
  measureKey: string;
  setMeasureKey: (key: string) => void;
}

export function MeasureHeader({ measureKey, setMeasureKey }: Props) {
  return (
    <aside
      className="flex flex-col gap-4 w-44 shrink-0 px-4 py-3 border-r
        border-gray-200"
    >
      <MeasureMenu
        value={measureKey}
        onChange={setMeasureKey}
        options={measures}
      />
    </aside>
  );
}

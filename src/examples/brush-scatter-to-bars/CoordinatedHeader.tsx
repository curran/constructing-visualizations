import { EncodingMenu } from './EncodingMenu';
import { MeasureMenu } from './MeasureMenu';
import { columns } from './columns';
import { measures } from './measures';

interface Props {
  xKey: string;
  setXKey: (key: string) => void;
  yKey: string;
  setYKey: (key: string) => void;
  measureKey: string;
  setMeasureKey: (key: string) => void;
}

export function CoordinatedHeader(props: Props) {
  const { xKey, setXKey, yKey, setYKey, measureKey, setMeasureKey } = props;
  return (
    <aside
      className="flex flex-col gap-4 w-52 shrink-0 px-4 py-3 border-r
        border-gray-200"
    >
      <EncodingMenu
        label="X Axis"
        value={xKey}
        onChange={setXKey}
        options={columns}
      />
      <EncodingMenu
        label="Y Axis"
        value={yKey}
        onChange={setYKey}
        options={columns}
      />
      <MeasureMenu
        value={measureKey}
        onChange={setMeasureKey}
        options={measures}
      />
    </aside>
  );
}

import { EncodingMenu } from './EncodingMenu';
import { columns } from './columns';

interface Props {
  xKey: string;
  yKey: string;
  setXKey: (key: string) => void;
  setYKey: (key: string) => void;
}

export function EncodingMenus({ xKey, yKey, setXKey, setYKey }: Props) {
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
    </aside>
  );
}

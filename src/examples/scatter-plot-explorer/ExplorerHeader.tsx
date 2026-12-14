import { EncodingMenu } from './EncodingMenu';
import { ColorLegend } from './ColorLegend';
import { columns } from './columns';
import { useInteraction } from './InteractionContext';

export function ExplorerHeader() {
  const { xKey, setXKey, yKey, setYKey } = useInteraction();
  return (
    <aside
      className="flex flex-col gap-4 w-44 shrink-0 px-4 py-3 border-r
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
      <ColorLegend />
    </aside>
  );
}

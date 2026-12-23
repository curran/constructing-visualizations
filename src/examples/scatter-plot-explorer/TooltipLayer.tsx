import { SiteCount } from './SiteCount';
import { Tooltip } from './Tooltip';
import { useInteraction } from './InteractionContext';
import type { PenguinRow } from './PenguinRow';

const numberFormat = new Intl.NumberFormat('en-US');

interface Props {
  data: PenguinRow[];
}

export function TooltipLayer({ data }: Props) {
  const { tooltip } = useInteraction();
  const row = tooltip ? (data[tooltip.index] ?? null) : null;

  if (!tooltip || !row) return null;

  return (
    <Tooltip x={tooltip.x} y={tooltip.y}>
      <SiteCount rows={data} row={row} />
      <div className="font-medium">{row.species}</div>
      <div>Bill length: {row.bill_length_mm} mm</div>
      <div>Bill depth: {row.bill_depth_mm} mm</div>
      {Number.isFinite(row.flipper_length_mm) && (
        <div>Flipper length: {row.flipper_length_mm} mm</div>
      )}
      {Number.isFinite(row.body_mass_g) && (
        <div>Body mass: {numberFormat.format(row.body_mass_g)} g</div>
      )}
    </Tooltip>
  );
}

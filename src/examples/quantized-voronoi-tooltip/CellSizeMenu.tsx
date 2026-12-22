export function CellSizeMenu({
  cellSize,
  onChange,
}: {
  cellSize: number;
  onChange: (size: number) => void;
}) {
  return (
    <label className="text-center">
      Grid cell size
      <select
        className="ml-2 rounded border border-gray-500 px-1"
        value={cellSize}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {[4, 12, 40].map((size) => (
          <option key={size} value={size}>
            {size} px
          </option>
        ))}
      </select>
    </label>
  );
}

import { clearButton } from './clearButton';
import { Histogram } from './Histogram';
import type { attributes, Interval } from './config';
import type { PenguinRow } from './PenguinRow';

interface Props {
  attribute: (typeof attributes)[number];
  data: PenguinRow[];
  filteredData: PenguinRow[];
  interval: Interval | null;
  onChange: (range: Interval | null) => void;
}

export function HistogramPanel(props: Props) {
  const { attribute, data, filteredData, interval, onChange } = props;
  return (
    <section className="flex h-full flex-col min-h-[200px]">
      <header className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">
          {attribute.label.replace(/ \(.*\)$/, '')}
        </h2>
        <button
          className={clearButton}
          aria-disabled={!interval}
          onClick={() => onChange(null)}
        >
          Clear {attribute.label}
        </button>
      </header>
      <Histogram
        data={data}
        filteredData={filteredData}
        value={attribute.value}
        label={attribute.label}
        interval={interval}
        onInterval={onChange}
      />
    </section>
  );
}

import { DateControls } from './DateControls';
import { useMemo, useState } from 'react';
import { useIncidentDataset } from './useIncidentDataset';
import { monthlyTotals } from './dates';
import { IncidentMap } from './IncidentMap';
import { TimeHistogram } from './TimeHistogram';
import type { DateRange } from './types';
export function MigrantDeathsExplorer() {
  const { data, error } = useIncidentDataset();
  const [selected, setSelected] = useState<DateRange | null>(null);
  const bins = useMemo(
    () => (data ? monthlyTotals(data.incidents) : []),
    [data],
  );
  const unlocated = useMemo(
    () => data?.incidents.filter((row) => !row.coordinates).length ?? 0,
    [data],
  );
  if (error) {
    return (
      <p role="alert" className="p-3">
        Check the map and incident files. From the course root run{' '}
        <code>
          node public/datasets/migrant-deaths/fetch-migrant-deaths.mjs
        </code>
      </p>
    );
  }
  if (!data)
    return (
      <p role="status" className="p-3">
        Loading incidents…
      </p>
    );
  return (
    <main className="flex h-full w-full flex-col overflow-y-auto p-3">
      <DateControls rows={data.incidents} range={selected} set={setSelected} />
      <IncidentMap {...data} selected={selected} unlocated={unlocated} />
      {bins.length > 0 && (
        <TimeHistogram bins={bins} selected={selected} onChange={setSelected} />
      )}
      <p className="shrink-0 pt-2 text-xs text-gray-700">
        Recorded incidents in which migrants died or went missing. Circle size
        shows the number reported dead and missing. The record is incomplete:
        an empty stretch of map is not evidence that no one died there.
        Source: IOM Missing Migrants Project, archived October 2019 subset.
      </p>
    </main>
  );
}

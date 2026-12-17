import { useEffect, useMemo, useState } from 'react';
import { csv } from 'd3-fetch';

type RowParser<Row> = (
  raw: Record<string, string | undefined>,
  index: number,
) => Row;

export function useDataset<Row extends object>(
  url: string,
  parseRow: RowParser<Row>,
) {
  const request = useMemo(() => ({ url, parseRow }), [url, parseRow]);
  const [result, setResult] = useState<{
    request: typeof request;
    data: Row[] | null;
    error: string | null;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    csv<Row>(request.url, { signal }, request.parseRow).then(
      (data) => {
        if (!signal.aborted) setResult({ request, data, error: null });
      },
      (error: unknown) => {
        if (!signal.aborted)
          setResult({ request, data: null, error: String(error) });
      },
    );
    return () => controller.abort();
  }, [request]);

  return result?.request === request
    ? { data: result.data, error: result.error }
    : { data: null, error: null };
}

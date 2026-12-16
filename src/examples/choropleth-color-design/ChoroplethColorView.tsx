import type { RefObject } from 'react';
import type { Dimensions } from './useDimensions';
import type { Scheme } from './Scheme';
import type { SchemeId } from './schemes';
import { SchemeMenu } from './SchemeMenu';
import { Legend } from './Legend';
import { CountyMap } from './CountyMap';
import { title } from './config';

interface Props {
  ref: RefObject<HTMLDivElement | null>;
  layer: RefObject<SVGGElement | null>;
  dimensions: Dimensions | null;
  scheme: Scheme | null;
  schemeId: SchemeId;
  setSchemeId: (id: SchemeId) => void;
  error: string | null;
  ready: boolean;
  empty: boolean;
}

export function ChoroplethColorView(props: Props) {
  const { ref, layer, dimensions, scheme, error, ready } = props;
  const { schemeId, setSchemeId } = props;

  return (
    <main className="flex flex-col w-full h-full">
      <h1 className="text-center text-xl pt-2">{title}</h1>
      <SchemeMenu schemeId={schemeId} setSchemeId={setSchemeId} />
      {scheme && <Legend swatches={scheme.legend} />}
      <div ref={ref} className="relative flex-1 min-h-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : props.empty ? (
          <p role="status">No county income observations to map.</p>
        ) : ready && dimensions ? (
          <CountyMap {...dimensions} layer={layer} />
        ) : (
          <p role="status">Loading counties or waiting for space…</p>
        )}
      </div>
    </main>
  );
}

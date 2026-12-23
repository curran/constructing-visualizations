interface Props {
  error: boolean;
  loaded: boolean;
  valid: boolean;
}

export function MusicStatus({ error, loaded, valid }: Props) {
  if (error)
    return (
      <p role="alert">
        Check the RIAA file and its columns. From the course root run{' '}
        <code>
          node public/datasets/riaa-us-revenue/fetch-riaa-us-revenue.mjs
        </code>
      </p>
    );
  if (!loaded) return <p role="status">Loading historical music revenue…</p>;
  if (!valid)
    return (
      <p role="alert">
        Check for duplicate or missing year and format pairs in the CSV.
      </p>
    );
  return null;
}

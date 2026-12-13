interface Props {
  data: unknown[] | null;
  error: string | null;
}

export function DataStatus({ data, error }: Props) {
  const message =
    error ??
    (!data ? 'Loading penguins…' : !data.length ? 'No penguin records.' : '');
  if (!message) return null;

  return (
    <div
      className="absolute inset-0 z-10 flex items-center justify-center
        pointer-events-none p-4"
    >
      <p
        role={error !== null ? 'alert' : 'status'}
        className="bg-white text-gray-900 rounded p-2 text-center break-words"
      >
        {message}
      </p>
    </div>
  );
}

interface ResetButtonProps {
  onReset: () => void;
}

export function ResetButton({ onReset }: ResetButtonProps) {
  return (
    <button
      className="mt-2 self-center rounded border border-gray-500 px-2 text-sm"
      onClick={onReset}
    >
      Reset view
    </button>
  );
}

import { useEffect, useMemo } from 'react';
import { useLatest } from './useLatest';
import { throttle } from './throttle';

export function useThrottledCallback<T>(
  callback: (value: T) => void,
  interval: number,
) {
  const latest = useLatest(callback);
  const timer = useMemo(
    () => throttle<T>((value) => latest.current(value), interval),
    [interval, latest],
  );
  useEffect(() => timer.cancel, [timer]);
  return timer;
}

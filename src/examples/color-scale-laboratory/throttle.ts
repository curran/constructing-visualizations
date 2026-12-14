export function throttle<Args extends unknown[]>(fn: (...args: Args) => void) {
  let frame: number | undefined;
  let pending: Args | undefined;

  const throttled = (...args: Args) => {
    pending = args;
    if (frame !== undefined) return;
    frame = requestAnimationFrame(() => {
      frame = undefined;
      const args = pending;
      pending = undefined;
      if (args) fn(...args);
    });
  };
  const cancel = () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    pending = undefined;
  };
  const flush = (...args: Args) => {
    cancel();
    fn(...args);
  };
  return Object.assign(throttled, { flush, cancel });
}

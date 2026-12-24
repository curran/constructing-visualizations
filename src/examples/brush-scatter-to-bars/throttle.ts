export function throttle<T>(emit: (value: T) => void, interval: number) {
  let last = -Infinity;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function cancel() {
    clearTimeout(timer);
    timer = undefined;
    last = -Infinity;
  }

  function run(value: T) {
    clearTimeout(timer);
    const wait = interval - (Date.now() - last);
    const deliver = () => {
      timer = undefined;
      last = Date.now();
      emit(value);
    };
    if (wait <= 0) deliver();
    else timer = setTimeout(deliver, wait);
  }

  return { run, cancel };
}

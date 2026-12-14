import { useEffect, useState } from 'react';

export function useOverlayToggle() {
  const [showOverlay, setShowOverlay] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const { altKey, ctrlKey, metaKey, repeat, isComposing } = event;
      if (altKey || ctrlKey || metaKey || repeat || isComposing) return;
      if (
        event.key.toLowerCase() !== 'v' ||
        (event.target instanceof HTMLElement &&
          (event.target.matches('input, select, textarea, button') ||
            event.target.isContentEditable))
      )
        return;
      setShowOverlay((value) => !value);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return showOverlay;
}

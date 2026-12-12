import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { revealAppearance } from './inkTransition';

const storageKey = 'sportfolio_appearance';

export function useAppearance() {
  const [mode, setMode] = useState(() =>
    document.documentElement.dataset.appearance === 'light' ? 'light' : 'dark'
  );
  const transitioning = useRef(false);

  async function toggleAppearance(event) {
    if (transitioning.current) return;
    const root = document.documentElement;
    const next = mode === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.appearance = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute(
        'content', getComputedStyle(root).getPropertyValue('--sf-canvas').trim()
      );
      flushSync(() => setMode(next));
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        // The switch still works when browser storage is unavailable.
      }
    };

    transitioning.current = true;
    try {
      await revealAppearance(event.currentTarget, apply);
    } finally {
      transitioning.current = false;
    }
  }

  return { mode, toggleAppearance };
}

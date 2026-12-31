import { useEffect, useRef, useState } from 'react';

const findAll = (section: HTMLElement, name: string) => [...section.querySelectorAll<HTMLElement>(`[data-${name}]`)];

/** True when the visitor's phone asks websites to save data. Not every browser tells. */
const savesData = () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/**
 * Starts the moving story once the page is readable. `isStill` turns true when this device cannot draw it or saves data:
 * the same words and pictures then stand below each other.
 */
export function useStory() {
  const section = useRef<HTMLElement>(null);
  const [isStill, setIsStill] = useState(false);

  useEffect(() => {
    // globals.css already shows the still version to these visitors.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let isGone = false;
    let stop: (() => void) | undefined;
    const start = async (root: HTMLElement) => {
      if (savesData()) throw new Error('This visitor saves data');
      const { startStory } = await import('./engine/start-story');
      const [stage, poster] = [findAll(root, 'stage')[0], findAll(root, 'poster')[0]];
      const canvas = stage.querySelector('canvas') as HTMLCanvasElement;
      stop = await startStory({ section: root, stage, poster, canvas, texts: findAll(root, 'text'), things: findAll(root, 'scene') });
      if (isGone) stop();
    };
    if (section.current) {
      start(section.current).catch((reason: Error) => {
        if (isGone) return;
        console.warn('The story stands still:', reason.message);
        setIsStill(true);
      });
    }

    return () => {
      isGone = true;
      stop?.();
    };
  }, []);

  return { section, isStill };
}

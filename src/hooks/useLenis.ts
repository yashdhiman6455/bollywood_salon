import { useEffect } from 'react';
import Lenis from 'lenis';

/** Height of the fixed header. */
const HEADER = 72;
let lenis: Lenis | null = null;

/** Smooth, weighted scrolling. Leaves reduced-motion visitors alone. */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const instance = new Lenis({ autoRaf: true });
    lenis = instance;
    return () => {
      instance.destroy();
      lenis = null;
    };
  }, []);
}

/** Moves straight to a section, for use while the page is covered. */
export function jumpTo(target: HTMLElement) {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target, { offset: -HEADER, immediate: true, force: true });
  } else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - HEADER, behavior: 'instant' });
}

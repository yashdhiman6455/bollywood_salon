import { useEffect } from 'react';
import Lenis from 'lenis';

/** Smooth scrolling, including #links. Leaves reduced-motion visitors alone. */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -72 } });
    return () => lenis.destroy();
  }, []);
}

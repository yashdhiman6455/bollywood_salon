import { useSyncExternalStore } from 'react';
import { jumpToId, scrollToId } from '../hooks/useLenis';

interface CurtainState {
  closed: boolean;
  label: string;
  /** False until the page has opened for the first time. */
  ready: boolean;
}

const LABELS: Record<string, string> = {
  hero: 'Welcome',
  services: 'Services',
  portfolio: 'Portfolio',
  about: 'Our Story',
  team: 'Meet the Team',
  booking: 'Book Your Chair'
};

let state: CurtainState = { closed: true, label: 'Loading', ready: false };
const listeners = new Set<() => void>();
const set = (next: Partial<CurtainState>) => {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
};
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const lessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useCurtain() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    () => state
  );
}

let loading = false;

/** Opens once the fonts and the hero photo are in. A slow connection never waits more than 4 seconds. */
export async function openWhenLoaded(heroImage: string) {
  if (loading) return;
  loading = true;
  const image = new Image();
  image.src = heroImage;
  const assets = Promise.allSettled([document.fonts.ready, image.decode()]);
  await Promise.all([Promise.race([assets, wait(4000)]), wait(lessMotion() ? 0 : 1000)]);
  const id = location.hash.slice(1);
  if (id) jumpToId(id);
  set({ closed: false, ready: true });
}

/** Closes the curtain, moves to the section behind it, then opens again. */
export async function travelTo(id: string) {
  const target = document.getElementById(id);
  if (!target || state.closed) return;
  if (lessMotion()) {
    scrollToId(id);
  } else {
    set({ closed: true, label: LABELS[id] ?? 'Loading' });
    await wait(850);
    jumpToId(id);
    await wait(150);
    set({ closed: false });
  }
  // Keyboard and screen reader users carry on from the section they chose.
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

/** Sends every in-page link through the curtain. Links marked data-smooth just scroll. */
export function handleSectionLinks(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  const id = link?.getAttribute('href')?.slice(1);
  if (!link || !id || !document.getElementById(id)) return;
  event.preventDefault();
  history.replaceState(null, '', `#${id}`);
  if ('smooth' in link.dataset) scrollToId(id);
  else void travelTo(id);
}

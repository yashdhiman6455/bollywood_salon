import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'light' | 'dark';

const KEY = 'bs-salon-theme';
const media = window.matchMedia('(prefers-color-scheme: dark)');
const listeners = new Set<() => void>();

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

const preferred = (): Theme => readStored() ?? (media.matches ? 'dark' : 'light');

// One shared value, so every part of the page changes together.
let current: Theme = preferred();

function paint() {
  const root = document.documentElement;
  root.classList.toggle('dark', current === 'dark');
  root.classList.toggle('light', current === 'light');
  root.style.colorScheme = current;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', current === 'dark' ? '#0D0D0D' : '#FDFBD4');
}

function apply(next: Theme) {
  current = next;
  paint();
  listeners.forEach((listener) => listener());
}

paint();
media.addEventListener('change', () => apply(preferred()));
window.addEventListener('storage', (event) => event.key === KEY && apply(preferred()));

/** Switches theme, opening the new one as a circle from the button that was pressed. */
function toggle(origin: { x: number; y: number }) {
  const next: Theme = current === 'light' ? 'dark' : 'light';
  const root = document.documentElement;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Private browsing: the choice still applies until the page is closed.
  }

  const commit = () => flushSync(() => apply(next));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !document.startViewTransition) {
    commit();
    return;
  }

  root.classList.add('theme-switch');
  const transition = document.startViewTransition(commit);
  const radius = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
        { duration: 750, easing: 'cubic-bezier(0.7, 0, 0.16, 1)', fill: 'both', pseudoElement: '::view-transition-new(root)' }
      );
    })
    .catch(() => {
      // The browser skipped the animation; the theme has still changed.
    });
  transition.finished.finally(() => root.classList.remove('theme-switch'));
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, () => current);
  return { theme, toggle };
}

import { AnimatePresence, motion } from 'framer-motion';
import { Scissors } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Logo } from './Logo';

/** Long enough to see the cut, even when everything is already cached. */
const SHORTEST = 1900;
const LONGEST = 7000;

const loadImage = (src: string) =>
  new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = image.onerror = () => resolve();
    image.src = src;
  });

/** One full page of the loader. It is drawn twice, so it can be cut in two. */
function Sheet({ count }: { count: number }) {
  return (
    <div className="absolute inset-0 bg-petrol text-ice">
      <Logo className="absolute left-6 top-6 h-9 w-40 sm:left-10 sm:top-10" />
      <p className="display absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[18.6vw] !leading-none text-ice/15">
        Bollywood
      </p>
      <p
        className="display absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[18.6vw] !leading-none"
        style={{ clipPath: `inset(-10% ${100 - count}% -10% 0)` }}
      >
        Bollywood
      </p>
      <div className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 bg-tomato" style={{ width: `${count}%` }} />
      <p className="display absolute bottom-6 left-6 text-6xl tabular-nums sm:bottom-10 sm:left-10 sm:text-8xl">{count}%</p>
    </div>
  );
}

/** Counts real downloads, then scissors finish their cut and the page opens. */
export function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const jobs: Promise<unknown>[] = [
      document.fonts.ready,
      import('../three/scenes').catch(() => null),
      // What the visitor sees first; the rest loads behind it.
      ...['hero-her', 'hero-him', 'style-her', 'style-him', 'style-colour', 'style-wedding'].map((name) => loadImage(`photos/${name}.jpg`))
    ];
    let finished = 0;
    jobs.forEach((job) => job.then(() => (finished += 1)));
    const began = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = performance.now() - began;
      // A slow connection should not keep anyone waiting.
      const loaded = elapsed > LONGEST ? 1 : finished / jobs.length;
      const next = Math.round(Math.min(loaded, elapsed / SHORTEST) * 100);
      setCount(next);
      if (next < 100) return;
      clearInterval(timer);
      window.setTimeout(() => {
        setDone(true);
        onDone();
      }, 200);
    }, 30);
    return () => clearInterval(timer);
  }, [onDone]);

  const halves = [
    { clip: 'inset(0 0 50% 0)', away: '-52%' },
    { clip: 'inset(50% 0 0 0)', away: '52%' }
  ];

  return (
    <AnimatePresence>
      {!done && (
        <motion.div key="loader" role="status" aria-label="Loading" className="fixed inset-0 z-[60] overflow-hidden">
          {halves.map(({ clip, away }) => (
            <motion.div
              key={away}
              aria-hidden
              className="absolute inset-0"
              exit={{ y: away }}
              transition={{ duration: 0.9, ease: [0.7, 0, 0.16, 1] }}
            >
              <div className="absolute inset-0" style={{ clipPath: clip }}>
                <Sheet count={count} />
              </div>
            </motion.div>
          ))}
          <motion.div
            aria-hidden
            className="absolute top-1/2 text-tomato"
            style={{ left: `${count}%` }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Scissors className="snip h-14 w-14 -translate-x-1/2 -translate-y-1/2 sm:h-20 sm:w-20" strokeWidth={1.6} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { portfolio } from '../data/salon';
import { Logo } from './Logo';

const loadImage = (src: string) =>
  new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = image.onerror = () => resolve();
    image.src = src;
  });

/** Counts real downloads: fonts, the 3D code and the gallery photos. */
export function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let active = true;
    const jobs: Promise<unknown>[] = [
      document.fonts.ready,
      import('../three/scenes').catch(() => null),
      ...portfolio.map((item) => loadImage(`photos/${item.id}.jpg`))
    ];
    let finished = 0;
    jobs.forEach((job) =>
      job.then(() => {
        finished += 1;
        if (active) setCount(Math.round((finished / jobs.length) * 100));
      })
    );
    const finish = () => {
      if (!active) return;
      active = false;
      setDone(true);
      onDone();
    };
    // A slow connection should not keep anyone waiting.
    const limit = window.setTimeout(finish, 5000);
    Promise.all(jobs).then(() => window.setTimeout(finish, 350));
    return () => {
      active = false;
      clearTimeout(limit);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.7, ease: [0.7, 0, 0.16, 1] }}
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-tomato p-6 text-night sm:p-10"
        >
          <Logo className="h-9 w-40" />
          <p role="status" aria-label="Loading" className="display text-[clamp(7rem,26vw,24rem)] !leading-[0.75] tabular-nums">
            {count}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

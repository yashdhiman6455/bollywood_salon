import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { jumpTo } from '../hooks/useLenis';
import { Logo } from './Logo';

const names: Record<string, string> = {
  top: 'Welcome',
  services: 'Services',
  tools: 'Our tools',
  look: 'Find your look',
  portfolio: 'Our work',
  about: 'About us',
  team: 'The team',
  booking: 'Book your chair',
  contact: 'Contact'
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** A short loader between sections: a sheet rises, the page moves behind it, and it lifts away. */
export function Passage() {
  const [name, setName] = useState<string | null>(null);
  const busy = useRef(false);
  const still = useReducedMotion();

  useEffect(() => {
    const onClick = async (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const id = (event.target as Element).closest('a[href^="#"]')?.getAttribute('href')?.slice(1);
      const target = id && document.getElementById(id);
      if (!id || !target) return;
      event.preventDefault();
      if (busy.current) return;
      busy.current = true;
      if (!still) {
        setName(names[id] ?? '');
        await wait(800);
      }
      jumpTo(target);
      history.replaceState(null, '', `#${id}`);
      if (!still) await wait(200);
      setName(null);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      busy.current = false;
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [still]);

  return (
    <AnimatePresence>
      {name !== null && (
        <motion.div
          role="status"
          initial={{ clipPath: 'inset(100% 0 0% 0)' }}
          animate={{ clipPath: 'inset(0% 0 0% 0)' }}
          exit={{ clipPath: 'inset(0% 0 100% 0)' }}
          transition={{ duration: 0.55, ease: [0.7, 0, 0.16, 1] }}
          className="fixed inset-0 z-[60] flex flex-col justify-between bg-petrol p-6 text-ice sm:p-10"
        >
          <Logo className="h-9 w-40" />
          <div className="overflow-hidden pb-[0.15em]">
            <motion.p
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="display text-[clamp(3rem,11vw,10rem)]"
            >
              {name}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

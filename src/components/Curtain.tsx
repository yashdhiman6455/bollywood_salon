import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { openWhenLoaded, useCurtain } from '../lib/curtain';
import { EASE } from './Motion';

const HERO = '/Gemini_Generated_Image_a23087426adf7ea0.png';

/** The loader: shown while the page loads, and again when moving between sections. */
export function Curtain() {
  const { closed, label } = useCurtain();

  useEffect(() => {
    void openWhenLoaded(HERO);
  }, []);

  const draw = (delay: number) => ({
    stroke: '#D4A817',
    strokeWidth: 5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { pathLength: { duration: 0.7, delay, ease: EASE }, opacity: { duration: 0.1, delay } }
  });

  return (
    <div className={`fixed inset-0 z-[100] overflow-hidden ${closed ? '' : 'pointer-events-none'}`}>
      <span role="status" className="sr-only">{closed ? `Loading ${label === 'Loading' ? '' : label}` : ''}</span>
      {(['left', 'right'] as const).map((side) => (
        <motion.div
          key={side}
          aria-hidden
          className={`absolute inset-y-0 w-[50.5%] border-[#D4A817]/40 bg-[#0A0A0A] ${side === 'left' ? 'left-0 border-r' : 'right-0 border-l'}`}
          initial={false}
          animate={{ x: closed ? '0%' : side === 'left' ? '-102%' : '102%' }}
          transition={{ duration: closed ? 0.5 : 0.85, ease: [0.76, 0, 0.24, 1] }}
        />
      ))}
      <AnimatePresence>
        {closed && (
          <motion.div
            key={label}
            aria-hidden
            className="absolute left-1/2 top-1/2 flex w-max flex-col items-center gap-5 bg-[#0A0A0A] px-4 py-6"
            style={{ x: '-50%', y: '-50%' }}
            exit={{ opacity: 0, scale: 1.12 }}
            transition={{ duration: 0.3 }}
          >
            <svg viewBox="0 0 120 120" fill="none" className="h-24 w-24 sm:h-28 sm:w-28">
              <motion.path {...draw(0.15)} d="M28 24H47C60 24 67 31 67 41C67 50 61 55 52 56C63 57 71 65 71 77C71 89 60 96 45 96H28V24Z" />
              <motion.path {...draw(0.25)} d="M88 31C79 20 59 22 55 37C51 51 77 55 81 69C85 84 68 99 50 92C41 89 39 81 39 77" />
            </svg>
            <motion.p
              className="font-display text-xl text-[#FDFBD4] sm:text-2xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25, ease: EASE }}
            >
              {label}
            </motion.p>
            <span className="h-px w-40 overflow-hidden bg-[#D4A817]/20">
              <motion.span
                className="block h-full w-1/2 bg-[#D4A817]"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

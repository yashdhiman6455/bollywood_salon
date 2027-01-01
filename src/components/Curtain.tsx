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
            <motion.img
              src="/mehak.png"
              alt="Mehak's Makeover"
              className="h-24 w-24 sm:h-28 sm:w-28"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE }}
            />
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

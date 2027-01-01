import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { testimonials } from '../data/salon';
import { cn } from '../lib/utils';

export function Quotes() {
  const [active, setActive] = useState(0);
  const quote = testimonials[active];

  return (
    <section id="reviews" className="bg-tomato py-24 text-night lg:py-32">
      <div className="wrap">
        <h2 className="sr-only">What clients say</h2>
        <div className="grid min-h-[17rem] items-center [perspective:1200px] lg:min-h-[21rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={quote.id}
              initial={{ rotateX: -70, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              exit={{ rotateX: 70, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[19em] text-balance display text-[clamp(1.9rem,1rem+3.6vw,4.5rem)] !leading-[1.02]"
            >
              “{quote.quote}”
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className={cn(
                'border-t-4 pt-3 text-left transition-colors',
                index === active ? 'border-night' : 'border-night/25 hover:border-night/60'
              )}
            >
              <span className="block text-xl font-semibold">{item.name}</span>
              <span>{item.role}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { looks, type Look } from '../data/salon';
import { cn } from '../lib/utils';

interface LookBuilderProps {
  onBook: (look: string, service: string) => void;
}

const groups = [
  { id: 'women', name: 'Women' },
  { id: 'men', name: 'Men' }
] as const;

/** Pick a style and see it full size; each choice is cut in over the last. */
export function LookBuilder({ onBook }: LookBuilderProps) {
  const [group, setGroup] = useState<'women' | 'men'>('women');
  const [look, setLook] = useState<Look>(looks.women[0]);

  return (
    <section id="look" className="overflow-hidden bg-ice text-night">
      <div className="wrap grid items-center gap-x-16 gap-y-8 lg:min-h-[100svh] lg:grid-cols-[1.05fr_1fr]">
        <div className="relative -mx-5 h-[68svh] min-h-[26rem] overflow-hidden bg-petrol sm:mx-0 lg:h-[100svh]">
          <AnimatePresence initial={false}>
            <motion.img
              key={look.id}
              src={`photos/${look.id}.jpg`}
              alt={look.name}
              initial={{ clipPath: 'inset(50% 0 50% 0)', scale: 1.15 }}
              animate={{ clipPath: 'inset(0% 0 0% 0)', scale: 1 }}
              exit={{ opacity: 0.999 }}
              transition={{ duration: 0.9, ease: [0.7, 0, 0.16, 1] }}
              className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
            />
          </AnimatePresence>
        </div>

        <div className="pb-20 lg:py-24">
          <h2 className="title max-w-[8em]">Find your look</h2>
          <fieldset className="mt-8">
            <legend className="sr-only">Who is it for?</legend>
            <div className="inline-flex rounded-full border-2 border-night p-1">
              {groups.map(({ id, name }) => (
                <label
                  key={id}
                  className={cn(
                    'relative flex min-h-11 cursor-pointer items-center rounded-full px-7 text-lg font-semibold transition-colors focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-4 focus-within:outline-night',
                    group === id ? 'bg-night text-ice' : 'hover:text-[#a83412]'
                  )}
                >
                  <input
                    type="radio"
                    name="group"
                    className="sr-only"
                    checked={group === id}
                    onChange={() => {
                      setGroup(id);
                      setLook(looks[id][0]);
                    }}
                  />
                  {name}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="sr-only">Style</legend>
            {looks[group].map((item) => {
              const chosen = item.id === look.id;
              return (
                <label
                  key={item.id}
                  className="relative flex cursor-pointer items-center gap-5 py-2 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-4 focus-within:outline-night"
                >
                  <input type="radio" name="look" className="sr-only" checked={chosen} onChange={() => setLook(item)} />
                  <img
                    src={`photos/${item.id}.jpg`}
                    alt=""
                    loading="lazy"
                    className={cn('h-16 shrink-0 object-cover object-[50%_25%] transition-[width] duration-500 ease-luxe', chosen ? 'w-24' : 'w-12')}
                  />
                  <span>
                    <span className={cn('display block text-[1.75rem] transition-opacity sm:text-4xl', !chosen && 'opacity-50')}>{item.name}</span>
                    {chosen && <span className="mt-1 block text-lg leading-snug">{item.note}</span>}
                  </span>
                </label>
              );
            })}
          </fieldset>

          <a href="#booking" onClick={() => onBook(look.name, look.service)} className="btn-tomato mt-9">
            Book this look
          </a>
        </div>
      </div>
    </section>
  );
}

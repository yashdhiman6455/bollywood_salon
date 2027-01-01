import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { services } from '../data/salon';
import { useScene } from '../hooks/useScene';
import { cn } from '../lib/utils';

interface StoryProps {
  onBook: (service: string) => void;
  /** True once the loader has lifted. */
  started: boolean;
}

/** Background, lit centre and copy colour for the hero and each service. */
const worlds = [
  { base: '#0b3b41', glow: '#1b6a70', text: 'text-ice' },
  { base: '#e7c8c1', glow: '#f8e9e5', text: 'text-night' },
  { base: '#dfe9e7', glow: '#ffffff', text: 'text-night' },
  { base: '#9cc6de', glow: '#cbe5f2', text: 'text-night' },
  { base: '#1f4f30', glow: '#3d8050', text: 'text-ice' }
];

// Each colour holds while its copy is on screen and changes between chapters.
const stops = worlds.flatMap((_, i) => (i === 0 ? [0, 0.42] : [i - 0.38, i + 0.42]));
const pairs = (key: 'base' | 'glow') => worlds.flatMap((world) => [world[key], world[key]]);

/**
 * The hero and the four services share one pinned 3D scene. Dust gathers into
 * two portraits, then scrolling brings in a photo and a tool for each service.
 */
export function Story({ onBook, started }: StoryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const startedRef = useRef(started);
  startedRef.current = started;
  const [chapter, setChapter] = useState(0);

  const readPosition = () => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    if (!section || !panel) return 0;
    return Math.max(0, -section.getBoundingClientRect().top / panel.offsetHeight);
  };

  const { canvasRef, failed } = useScene((scenes, canvas) =>
    scenes.mountStory(canvas, readPosition, () => startedRef.current)
  );

  const { scrollY } = useScroll();
  const position = useTransform(scrollY, () => {
    const at = readPosition();
    const next = Math.min(worlds.length - 1, Math.round(at));
    if (next !== chapter) setChapter(next);
    return at;
  });
  const lift = useTransform(position, (at) => `${-at * 135}svh`);
  const base = useTransform(position, stops, pairs('base'));
  const glow = useTransform(position, stops, pairs('glow'));
  const floor = useTransform(base, (color) => `linear-gradient(to top, ${color} 55%, transparent)`);
  const background = useTransform(
    [base, glow],
    ([b, g]: string[]) => `radial-gradient(ellipse 60% 75% at 58% 45%, ${g} 0%, ${b} 75%)`
  );

  return (
    <div id="top" ref={sectionRef} className="relative bg-petrol">
      <motion.div style={{ background }} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* A magazine masthead: the portraits hang in front of the name. */}
        <motion.h1 style={{ y: lift }} className="display absolute inset-x-0 top-[4.75rem] text-center text-[18.6vw] !leading-[0.8] text-ice">
          Bollywood <span className="sr-only">Salon</span>
        </motion.h1>
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        {failed && (
          <img
            src={`photos/${['hero-her', 'style-her', 'style-him', 'style-colour', 'style-wedding'][chapter]}.jpg`}
            alt=""
            className="absolute right-[6%] top-[16%] h-[44%] object-cover lg:h-[74%]"
          />
        )}
        {/* On phones the copy sits over the photo, so it fades into the colour. */}
        <motion.div aria-hidden style={{ backgroundImage: floor }} className="absolute inset-x-0 bottom-0 h-[52%] lg:hidden" />
        {/* Where you are in the services. */}
        <div
          aria-hidden
          className={cn(
            'absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-3 transition-[opacity,color] duration-500 lg:flex',
            worlds[chapter].text,
            chapter === 0 && 'opacity-0'
          )}
        >
          {services.map((service, index) => (
            <span
              key={service.id}
              className={cn('h-[3px] bg-current transition-all duration-500', index + 1 === chapter ? 'w-12' : 'w-5 opacity-40')}
            />
          ))}
        </div>
      </motion.div>

      <div className="relative -mt-[100svh]">
        <section ref={panelRef} className={cn('min-h-[135svh]', worlds[0].text)}>
          <div className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-8 pt-24 lg:pb-12">
            <div className="wrap mt-auto flex flex-col lg:mt-auto gap-6 !max-w-none lg:!px-8 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-[23rem] lg:max-w-[16rem] text-xl leading-snug lg:text-[1.375rem]">
                Hair, colour, grooming and wedding looks for women and men in Bandra West, Mumbai.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#booking" className="btn-tomato">
                  Book a chair
                </a>
                <a href="#look" className="btn bg-ice text-night hover:bg-white">
                  Find your look
                </a>
              </div>
            </div>
          </div>
        </section>

        <div id="services">
          {services.map((service, index) => {
            const dark = worlds[index + 1].text === 'text-ice';
            return (
              <section key={service.id} className={cn('min-h-[135svh]', worlds[index + 1].text)}>
                <div className="wrap flex min-h-[100svh] flex-col justify-end pb-10 lg:justify-center lg:pb-0">
                  <h2 className="display max-w-[5em] text-[clamp(2.75rem,1.2rem+5.4vw,6.5rem)]">{service.title}</h2>
                  <p className="mt-4 max-w-[26rem] text-xl leading-snug lg:mt-7 lg:text-2xl">{service.description}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-9">
                    <a
                      href="#booking"
                      onClick={() => onBook(service.title)}
                      className={dark ? 'btn-tomato' : 'btn-ink'}
                    >
                      Book {service.title.toLowerCase()}
                    </a>
                    <span className="text-xl font-semibold">From {service.from}</span>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

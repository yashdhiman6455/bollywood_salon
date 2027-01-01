import { useMotionValueEvent, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { portfolio, salonInfo } from '../data/salon';
import { useScene } from '../hooks/useScene';

const AIR = '#0b3b41';

/** Fly through the salon's photos as you scroll. */
export function Work() {
  const ref = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(-1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const { canvasRef, failed } = useScene((scenes, canvas) =>
    scenes.mountFlight(canvas, portfolio.map((item) => `photos/${item.id}.jpg`), () => scrollYProgress.get(), AIR)
  );

  // Names the photo closest to the viewer. Matches the spacing in mountFlight.
  useMotionValueEvent(scrollYProgress, 'change', (at) => {
    const travelled = -3 + at * ((portfolio.length - 1) * 2.7 + 6.5);
    setCurrent(Math.min(portfolio.length - 1, Math.max(-1, Math.round((travelled - 2.2) / 2.7))));
  });

  const instagram = (
    <a href={salonInfo.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4 hover:text-tomato">
      See more on Instagram
    </a>
  );

  if (failed) {
    return (
      <section id="portfolio" className="bg-petrol py-24 text-ice">
        <div className="wrap">
          <h2 className="title">Our work</h2>
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {portfolio.map((item) => (
              <li key={item.id}>
                <img src={`photos/${item.id}.jpg`} alt={item.label} loading="lazy" width={720} height={960} />
                <p className="mt-2">{item.label}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8">{instagram}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" ref={ref} className="relative h-[520svh] bg-petrol text-ice">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 grid place-items-center">
          <h2 className="display text-center text-[clamp(4rem,15vw,15rem)]">Our work</h2>
        </div>
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        <ul className="sr-only">
          {portfolio.map((item) => (
            <li key={item.id}>{item.label}</li>
          ))}
        </ul>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 bg-gradient-to-t from-petrol to-transparent p-5 pt-20 text-lg sm:p-8 sm:pt-24 lg:text-xl">
          <p aria-hidden className="font-semibold">
            {current >= 0 ? portfolio[current].label : 'Keep scrolling'}
          </p>
          {instagram}
        </div>
      </div>
    </section>
  );
}

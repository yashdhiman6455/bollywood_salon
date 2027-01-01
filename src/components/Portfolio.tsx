import { useAnimationFrame, useInView, useReducedMotion, useScroll, useSpring, useVelocity } from 'framer-motion';
import { useRef } from 'react';
import { portfolio } from '../data/salon';
import { Reveal, RiseText } from './Motion';

/** The photo strip curves in 3D around the centre, follows the scroll, and can be dragged. */
export function Portfolio() {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const pace = useRef(1);
  const hover = useRef(false);
  const fling = useRef(0);
  const drag = useRef<{ x: number; at: number } | null>(null);
  const still = useReducedMotion();
  const seen = useInView(stageRef, { margin: '100px' });
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 260, damping: 50 });
  const items = [...portfolio, ...portfolio];

  useAnimationFrame((_, delta) => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track || !seen) return;
    const dt = Math.min(delta, 50) / 1000;
    const cards = track.children as HTMLCollectionOf<HTMLElement>;
    const loop = cards[portfolio.length].offsetLeft - cards[0].offsetLeft;

    pace.current += ((hover.current || drag.current ? 0 : 1) - pace.current) * Math.min(1, dt * 5);
    if (!drag.current) {
      const own = still ? 0 : 58 * pace.current + Math.max(-1800, Math.min(1800, velocity.get())) * 0.22;
      offset.current += (own + fling.current) * dt;
      fling.current *= Math.exp(-dt * 3.2);
    }
    offset.current = ((offset.current % loop) + loop) % loop;
    track.style.transform = `translate3d(${-offset.current}px,0,0)`;
    if (still) return;

    const middle = stage.clientWidth / 2;
    for (const card of cards) {
      const away = (card.offsetLeft - offset.current + card.offsetWidth / 2 - middle) / middle;
      const t = Math.max(-1.3, Math.min(1.3, away));
      card.style.transform = `perspective(1100px) translateZ(${-150 * t * t}px) rotateY(${-30 * t}deg)`;
    }
  });

  return (
    <section id="portfolio" className="container-luxe scroll-mt-24 py-24 sm:py-32 relative overflow-hidden bg-[#FDFBD4] dark:bg-[#0D0D0D]">
      <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <Reveal y={12}><p className="eyebrow mb-3">Scene 03 — The Archive</p></Reveal>
          <RiseText text="Portfolio" className="section-head mb-4" />
          <Reveal delay={0.15}>
            <p className="text-base leading-relaxed text-[#1A1A1A] dark:text-[#FDFBD4]/80 max-w-md">
              A continuous scroll of editorial transformations. Follow us @bollywoodsalon for daily inspiration.
            </p>
          </Reveal>
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative flex cursor-grab touch-pan-y select-none items-center overflow-hidden py-20 active:cursor-grabbing sm:py-28"
        onPointerEnter={(event) => { hover.current = event.pointerType === 'mouse'; }}
        onPointerLeave={() => { hover.current = false; }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, at: event.timeStamp };
          fling.current = 0;
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          const moved = drag.current.x - event.clientX;
          const time = Math.max(1, event.timeStamp - drag.current.at);
          offset.current += moved;
          fling.current = fling.current * 0.6 + (moved / time) * 1000 * 0.4;
          drag.current = { x: event.clientX, at: event.timeStamp };
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
      >
        <div ref={trackRef} className="relative flex gap-8 sm:gap-12 will-change-transform">
          {items.map((item, index) => (
            <div key={`${item.id}-${index}`} aria-hidden={index >= portfolio.length} className="shrink-0 w-[260px] sm:w-[320px] will-change-transform">
              <div className="rounded-2xl overflow-hidden border border-[#D4A817]/20 bg-[#FDFBD4] dark:bg-[#151515] shadow-glass-light dark:shadow-glass-dark group transition-all duration-300 hover:scale-105 hover:shadow-accent dark:hover:shadow-[0_0_40px_rgba(212,168,23,0.4)]">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.label}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    width="900"
                    height="1200"
                    className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-body font-semibold uppercase tracking-wider text-[#8A6700] dark:text-[#D4A817]">{item.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

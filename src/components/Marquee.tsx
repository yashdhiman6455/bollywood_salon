import { useAnimationFrame, useInView, useReducedMotion, useScroll, useSpring, useVelocity } from 'framer-motion';
import { useRef } from 'react';
import { marqueeItems } from '../data/salon';

/** The ribbon speeds up, leans and changes direction with the scroll. */
export function Marquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const direction = useRef(1);
  const still = useReducedMotion();
  const seen = useInView(sectionRef);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 50 });
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  useAnimationFrame((_, delta) => {
    const track = trackRef.current;
    if (!track || !seen || still) return;
    const push = Math.max(-2400, Math.min(2400, velocity.get()));
    if (Math.abs(push) > 40) direction.current = Math.sign(push);
    const half = track.scrollWidth / 2;
    offset.current += (direction.current * 55 + push * 0.28) * (Math.min(delta, 50) / 1000);
    offset.current = ((offset.current % half) + half) % half;
    track.style.transform = `translate3d(${-offset.current}px,0,0) skewX(${push * -0.006}deg)`;
  });

  return (
    <section ref={sectionRef} aria-label="Services ribbon" className="relative z-10 select-none overflow-hidden border-y border-line/40 dark:border-white/10 bg-parchment dark:bg-obsidian py-6">
      <div ref={trackRef} className="flex w-max font-body text-xs font-semibold uppercase tracking-[0.12em] text-cocoa dark:text-amber sm:text-sm will-change-transform">
        {items.map((item, index) => (
          <div key={`${item}-${index}`} aria-hidden={index >= marqueeItems.length} className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6">
            <span className="whitespace-nowrap">{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber dark:bg-amber" />
          </div>
        ))}
      </div>
    </section>
  );
}

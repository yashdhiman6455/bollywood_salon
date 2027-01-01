import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { beforeAfter } from '../data/salon';
import { RiseText } from './Motion';

export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [position, setPosition] = useState(50);
  const articleRef = useRef<HTMLElement>(null);
  const sweep = useRef<{ stop: () => void } | null>(null);
  const still = useReducedMotion();
  const seen = useInView(containerRef, { once: true, amount: 0.6 });
  const { scrollYProgress } = useScroll({ target: articleRef, offset: ['start end', 'start 35%'] });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], still ? [1, 1] : [0.82, 1]), { stiffness: 160, damping: 28 });
  const drift = useTransform(scrollYProgress, [0, 1], still ? [1, 1] : [1.25, 1]);

  // Once, on arrival, the handle sweeps across to show that it can be dragged.
  useEffect(() => {
    if (!seen || still) return;
    sweep.current = animate(50, [50, 88, 14, 50], { duration: 2.6, ease: 'easeInOut', onUpdate: setPosition });
    return () => sweep.current?.stop();
  }, [seen, still]);

  const updateFromClientX = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, next)));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    sweep.current?.stop();
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    updateFromClientX(event.clientX);
  };

  const stopDragging = () => {
    dragging.current = false;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    sweep.current?.stop();
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((value) => Math.max(8, value - 4));
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((value) => Math.min(92, value + 4));
    }
    if (event.key === 'Home') {
      event.preventDefault();
      setPosition(8);
    }
    if (event.key === 'End') {
      event.preventDefault();
      setPosition(92);
    }
  };

  return (
    <motion.article
      ref={articleRef}
      style={{ scale }}
      className="flex flex-col justify-between overflow-hidden rounded-3xl border border-line/40 dark:border-white/10 bg-parchment dark:bg-obsidian shadow-glass-light dark:shadow-glass-dark p-5 sm:p-6 lg:col-span-8"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <span className="text-xs font-body font-semibold uppercase tracking-[0.12em] text-[#8A6700] dark:text-amber">The Transformation</span>
          <RiseText as="h3" text="Raw → Couture" className="mt-1 font-display text-xl text-ink dark:text-parchment sm:text-2xl" />
        </div>
        <span className="hidden shrink-0 text-xs text-muted dark:text-parchment/60 sm:inline">Drag handle ↔</span>
      </div>

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        className="relative h-72 touch-pan-y select-none overflow-hidden rounded-2xl border border-line/40 dark:border-white/10 sm:h-96"
      >
        <div className="absolute inset-0">
          <motion.img style={{ scale: drift }} src={beforeAfter.after} alt="Sleek hair after salon treatment" draggable={false} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-obsidian/15 to-transparent" />
          <div className="absolute bottom-4 right-4 text-right sm:bottom-8 sm:right-10">
            <p className="text-xs font-body uppercase tracking-[0.12em] text-parchment/80">After</p>
            <p className="mt-1 font-display text-xl text-parchment drop-shadow-lg sm:text-4xl">Velvet Glass<br />Blowout</p>
            <p className="mt-2 text-xs text-parchment/80">Mirror shine, zero frizz</p>
          </div>
        </div>

        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <motion.img style={{ scale: drift }} src={beforeAfter.before} alt="Raw hair before salon treatment" draggable={false} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/35 to-obsidian/20" />
          <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-10">
            <p className="text-xs font-body uppercase tracking-[0.12em] text-parchment/80">Before</p>
            <p className="mt-1 font-display text-xl text-parchment/80 drop-shadow-lg sm:text-4xl">Raw &amp;<br />Unstyled</p>
            <p className="mt-2 text-xs text-parchment/70">Pre-ritual canvas</p>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-amber dark:bg-amber shadow-[0_0_18px_rgba(184,134,11,0.9)] dark:shadow-[0_0_18px_rgba(212,165,116,0.9)]" style={{ left: `${position}%` }}>
          <div
            role="slider"
            tabIndex={0}
            aria-label="Reveal before and after comparison"
            aria-valuemin={8}
            aria-valuemax={92}
            aria-valuenow={Math.round(position)}
            aria-valuetext={`${Math.round(position)} percent couture revealed`}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-amber dark:border-amber bg-parchment dark:bg-obsidian text-sm font-bold text-ink dark:text-amber shadow-[0_10px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.55)] transition-transform hover:scale-105 active:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber/40 dark:focus-visible:ring-amber/40"
          >
            ↔
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <a href="#booking" className="btn-ghost text-sm">
          Book a Colour Consultation →
        </a>
      </div>
    </motion.article>
  );
}
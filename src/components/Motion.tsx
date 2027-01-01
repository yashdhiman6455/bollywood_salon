import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue
} from 'framer-motion';
import { Fragment, useEffect, useRef, type PointerEvent, type ReactNode } from 'react';
import { cn } from '../lib/utils';

export const EASE = [0.22, 1, 0.36, 1] as const;

/** A heading whose words rise into place one after another. */
export function RiseText({
  text,
  as = 'h2',
  className,
  delay = 0,
  show
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  /** Leave out to play on scroll; pass a value to decide when it plays. */
  show?: boolean;
}) {
  const Tag = motion[as];
  const words = text.split(' ');
  return (
    <Tag
      aria-label={text}
      className={className}
      initial="hidden"
      {...(show !== undefined ? { animate: show ? 'show' : 'hidden' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } })}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span aria-hidden className="-mx-[0.12em] -mb-[0.24em] inline-block overflow-hidden px-[0.12em] pb-[0.24em] align-baseline">
            <motion.span
              className="inline-block origin-bottom-left"
              variants={{
                hidden: { y: '115%', rotate: 7 },
                show: { y: 0, rotate: 0, transition: { duration: 0.95, ease: EASE } }
              }}
            >
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Fades and lifts its content in when it enters the screen. */
export function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 28
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A card that stands up from the page in 3D as it scrolls into view. */
export function StandUp({ children, className, index = 0 }: { children: ReactNode; className?: string; index?: number }) {
  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 1100, transformOrigin: '50% 100%', willChange: 'transform' }}
      initial={{ opacity: 0, y: 90, rotateX: -32, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, delay: index * 0.11, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** An image uncovered like a curtain, which then drifts inside its frame on scroll. */
export function CurtainImage({
  src,
  alt,
  className,
  imgClassName,
  delay = 0,
  drift = 7
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
  drift?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : [`-${drift}%`, `${drift}%`]);
  // The ref sits outside the clipped layer: a fully clipped element never counts as "in view".
  const seen = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <motion.div
        className="h-full w-full"
        initial={still ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={seen || still ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration: 1.2, delay, ease: EASE }}
      >
        <motion.div className="h-full w-full" style={{ y, scale: 1 + (drift * 2.4) / 100 }}>
          <img src={src} alt={alt} loading="lazy" decoding="async" className={cn('h-full w-full object-cover', imgClassName)} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Leans towards the pointer in 3D with a soft gold light under it. Mouse only. */
export function Tilt({ children, className, max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const still = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const glow = useSpring(0, { stiffness: 200, damping: 30 });
  const spring = { stiffness: 220, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const light = useMotionTemplate`radial-gradient(340px circle at ${gx} ${gy}, rgba(232, 197, 71, 0.28), transparent 70%)`;

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (still || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width);
    py.set((event.clientY - box.top) / box.height);
    glow.set(1);
  };
  const leave = () => {
    px.set(0.5);
    py.set(0.5);
    glow.set(0);
  };

  return (
    <div className={cn('h-full', className)} onPointerMove={move} onPointerLeave={leave}>
      <motion.div className="relative h-full" style={{ rotateX, rotateY, transformPerspective: 900 }}>
        {children}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-3xl" style={{ background: light, opacity: glow }} />
      </motion.div>
    </div>
  );
}

/** Pulls its content gently towards the pointer. Mouse only. */
export function Magnetic({ children, className, strength = 0.28 }: { children: ReactNode; className?: string; strength?: number }) {
  const still = useReducedMotion();
  const spring = { stiffness: 260, damping: 16, mass: 0.4 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  return (
    <div
      className={cn('inline-flex', className)}
      onPointerMove={(event) => {
        if (still || event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - box.left - box.width / 2) * strength);
        y.set((event.clientY - box.top - box.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div className="inline-flex w-full" style={{ x, y }}>
        {children}
      </motion.div>
    </div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

/** A paragraph that lights up word by word as it is scrolled past. */
export function LightText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 60%'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {still
        ? text
        : words.map((word, index) => (
            <Word key={index} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]}>
              {index < words.length - 1 ? `${word} ` : word}
            </Word>
          ))}
    </p>
  );
}

/** Counts up to the number inside a label such as "2,400+". */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  useEffect(() => {
    const digits = value.match(/[\d,]+/)?.[0];
    if (!digits || !seen || still) return;
    const controls = animate(0, Number(digits.replace(/,/g, '')), {
      duration: 1.8,
      ease: EASE,
      onUpdate: (now) => {
        if (ref.current) ref.current.textContent = value.replace(digits, Math.round(now).toLocaleString('en-US'));
      }
    });
    return () => controls.stop();
  }, [seen, still, value]);
  return (
    <p className={className} aria-label={value}>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
    </p>
  );
}

/** Thin gold line along the top that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gold-button" />;
}

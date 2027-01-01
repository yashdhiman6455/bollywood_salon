import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { GoldDust } from './GoldDust';
import { useCurtain } from '../lib/curtain';
import { EASE, Magnetic, RiseText } from './Motion';

interface HeroProps {
  onBook: () => void;
}

export function Hero({ onBook }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  // Everything waits for the loader to open.
  const { ready } = useCurtain();
  const heroDelay = 0.25;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const pick = <T,>(moving: T, still: T) => (reduceMotion ? still : moving);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], pick([1, 0], [1, 1]));
  const copyY = useTransform(scrollYProgress, [0, 1], pick([0, -170], [0, 0]));
  const photoY = useTransform(scrollYProgress, [0, 1], pick(['0%', '22%'], ['0%', '0%']));
  const photoScale = useTransform(scrollYProgress, [0, 1], pick([1.04, 1.2], [1, 1]));
  const ringScale = useTransform(scrollYProgress, [0, 1], pick([1, 2.1], [1, 1]));
  // As the hero leaves, its lower corners round off and it narrows, like a card being put away.
  const frame = useTransform(scrollYProgress, [0, 1], pick(['inset(0% 0% 0% 0% round 0px)', 'inset(0% 5% 6% 5% round 0px 0px 48px 48px)'], ['inset(0% 0% 0% 0% round 0px)', 'inset(0% 0% 0% 0% round 0px)']));
  // The photo and the ring lean with the pointer at different depths.
  const spring = { stiffness: 60, damping: 18 };
  const leanX = useSpring(0, spring);
  const leanY = useSpring(0, spring);
  const ringX = useTransform(leanX, (v) => v * -2.2);
  const ringY = useTransform(leanY, (v) => v * -2.2);

  return (
    <motion.section
      id="hero"
      ref={sectionRef}
      style={{ clipPath: frame }}
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== 'mouse') return;
        leanX.set((event.clientX / innerWidth - 0.5) * -22);
        leanY.set((event.clientY / innerHeight - 0.5) * -16);
      }}
      className="relative flex min-h-[100svh] scroll-mt-20 flex-col items-center justify-center overflow-hidden px-0 pb-16 pt-24 sm:px-4"
    >
      {/* Hero Background: Moody dark marble-and-gold salon interior */}
      <div className="absolute inset-0 z-0">
        <motion.div className="h-full w-full will-change-transform" style={{ y: photoY, scale: photoScale }}>
        <motion.img
          initial={{ scale: 1.22 }}
          animate={ready ? { scale: 1.04 } : undefined}
          transition={{ duration: 2.4, delay: heroDelay - 0.1, ease: EASE }}
          src="/Gemini_Generated_Image_a23087426adf7ea0.png"
          alt="Bollywood Salon editorial hair studio"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center"
          style={{
            objectPosition: 'center center',
            x: leanX,
            y: leanY
          }}
        />
        </motion.div>
        {/* Dark vignette gradient: #09090A to rgba(9,9,10,0.35) left→right + far-right edge darkening */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090A] via-[#0D0D0D]/60 to-[rgba(9,9,10,0.35)]" />
        {/* Far-right edge darkening */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-[#09090A]/40 to-[#09090A]" />
        {/* Subtle top vignette for headline contrast */}
        <div className="absolute top-0 left-0 right-0 h-2/3 bg-gradient-to-b from-[#09090A]/60 via-transparent to-transparent" />
      </div>

      {/* Subtle ambient gold ring glow (centered, subtle) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <motion.div style={{ x: ringX, y: ringY, scale: ringScale }} className="absolute left-1/2 top-1/2 -ml-[250px] -mt-[250px] h-[500px] w-[500px] rounded-full border border-[#D4A817]/10 sm:-ml-[350px] sm:-mt-[350px] sm:h-[700px] sm:w-[700px]" />
        <GoldDust className="absolute inset-0 h-full w-full" />
      </div>

      {/* Left Column: Single Large Lockup + Copy */}
      <motion.div
        className="relative z-20 flex w-full max-w-7xl items-start justify-between gap-12 px-4 sm:px-6"
        style={{ y: copyY, opacity: copyOpacity }}
      >
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-w-0 max-w-[620px] flex-col gap-7"
        >
          {/* SINGLE LARGE HERO LOCKUP: Main logo image from public folder - no box, no shadow */}
          <motion.img
            src="/main logo.png"
            alt="Bollywood Salon"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: heroDelay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              // Fades the edges of the logo file, whose own black backdrop shows as a box on phones.
              maskImage: 'linear-gradient(to right, transparent, #000 9%, #000 93%, transparent), linear-gradient(to bottom, transparent, #000 24%, #000 76%, transparent)',
              maskComposite: 'intersect'
            }}
            className="w-48 sm:w-64 md:w-80 shrink-0 mb-6"
          />

          {/* Headline */}
          <RiseText
            as="h1"
            show={ready}
            delay={heroDelay + 0.2}
            text="Your Most Confident Version Starts Here."
            className="section-head hero-head text-balance mb-4 text-[#FDFBD4]"
          />

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: heroDelay + 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg font-body leading-relaxed text-[#FDFBD4]/90 max-w-md sm:text-xl"
          >
            Expert colour. Effortless style. Every time.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: heroDelay + 0.75, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-4 sm:flex-row sm:gap-6"
          >
            <Magnetic>
              <button type="button" onClick={onBook} className="btn-gold">
                BOOK YOUR APPOINTMENT
              </button>
            </Magnetic>
            <Magnetic>
              <a href="#portfolio" className="btn-ghost border-[#FDFBD4]/30 text-[#FDFBD4] hover:bg-[#FDFBD4]/10 hover:text-[#FDFBD4]">
                VIEW OUR WORK
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Right side: REMOVED - no mirror/girl, no bright strip, no decorative circles */}
      </motion.div>

      {/* Scroll Cue: SCROLL TO ENTER in #FDFBD4/gold */}
      <motion.a
        href="#services"
        data-smooth
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: heroDelay + 1.2, duration: 0.8 }}
        className="mt-16 flex flex-col items-center gap-2 text-[#FDFBD4] transition hover:text-[#D4A817]"
        aria-label="Scroll to services"
      >
        <span className="text-xs font-body uppercase tracking-[0.12em] text-[#FDFBD4]">SCROLL TO ENTER</span>
        <motion.span
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="block h-10 w-px origin-top bg-gradient-to-b from-[#D4A817] to-transparent"
        />
      </motion.a>
    </motion.section>
  );
}
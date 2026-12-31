import { motion, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

interface HeroProps {
  onBook: () => void;
}

export function Hero({ onBook }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const copyOpacity = reduceMotion ? 1 : 0.9;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] scroll-mt-20 flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-20"
    >
      {/* Hero Background: Moody dark marble-and-gold salon interior */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Gemini_Generated_Image_a23087426adf7ea0.png"
          alt="Bollywood Salon editorial hair studio"
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center"
          style={{
            objectPosition: 'center center',
          }}
        />
        {/* Dark vignette gradient: #09090A to rgba(9,9,10,0.35) left→right + far-right edge darkening */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090A] via-[#0D0D0D]/60 to-[rgba(9,9,10,0.35)]" />
        {/* Far-right edge darkening */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-[#09090A]/40 to-[#09090A]" />
        {/* Subtle top vignette for headline contrast */}
        <div className="absolute top-0 left-0 right-0 h-2/3 bg-gradient-to-b from-[#09090A]/60 via-transparent to-transparent" />
      </div>

      {/* Subtle ambient gold ring glow (centered, subtle) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4A817]/10 sm:h-[700px] sm:w-[700px]" />
      </div>

      {/* Left Column: Single Large Lockup + Copy */}
      <motion.div
        className="relative z-20 flex w-full max-w-7xl items-start justify-between gap-12 px-4 sm:px-6"
        style={{ y: 0, opacity: copyOpacity }}
      >
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex max-w-[580px] flex-col gap-7"
        >
          {/* SINGLE LARGE HERO LOCKUP: Main logo image from public folder - no box, no shadow */}
          <motion.img
            src="/main logo.png"
            alt="Bollywood Salon"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-48 sm:w-64 md:w-80 shrink-0 mb-6"
          />

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="section-head text-balance mb-4"
          >
            Your Most Confident Version Starts Here.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg raleway font-light leading-relaxed tracking-wide text-[#FDFBD4]/90 max-w-sm sm:text-xl"
          >
            Expert colour. Effortless style. Every time.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-4 sm:flex-row sm:gap-6"
          >
            <button type="button" onClick={onBook} className="btn-gold">
              BOOK YOUR APPOINTMENT
            </button>
            <a href="#portfolio" className="btn-ghost">
              VIEW OUR WORK
            </a>
          </motion.div>
        </motion.div>

        {/* Right side: REMOVED - no mirror/girl, no bright strip, no decorative circles */}
      </motion.div>

      {/* Scroll Cue: SCROLL TO ENTER in #FDFBD4/gold */}
      <motion.a
        href="#services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="mt-16 flex flex-col items-center gap-2 text-[#FDFBD4] transition hover:text-[#D4A817]"
        aria-label="Scroll to services"
      >
        <span className="text-[10px] raleway uppercase tracking-[0.35em] text-[#FDFBD4]">SCROLL TO ENTER</span>
        <motion.span
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="block h-10 w-px origin-top bg-gradient-to-b from-[#D4A817] to-transparent"
        />
      </motion.a>
    </section>
  );
}
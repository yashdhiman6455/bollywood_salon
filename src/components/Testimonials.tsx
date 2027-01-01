import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal, RiseText, StandUp, Tilt } from './Motion';
import { testimonials } from '../data/salon';

export function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const ring = useTransform(scrollYProgress, [0, 1], still ? [1, 1] : [0.5, 1.8]);
  return (
    <section ref={ref} className="container-luxe scroll-mt-24 py-24 sm:py-32 relative overflow-hidden bg-[#FDFBD4] dark:bg-[#0D0D0D]">
      <div className="absolute inset-0 z-0">
        <motion.div style={{ x: '-50%', y: '-50%', scale: ring }} className="absolute left-1/2 top-1/2 h-[500px] w-[500px] rounded-full border border-[#D4A817]/15" />
      </div>

      <div className="relative z-10 mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <Reveal y={12}><p className="eyebrow mb-3">Scene 06 — The Client Book</p></Reveal>
          <RiseText text="Testimonials" className="section-head mb-4" />
          <p className="text-base leading-relaxed text-[#1A1A1A] dark:text-[#FDFBD4]/80 max-w-md">
            Words from the chairs behind the mirror.
          </p>
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <StandUp key={testimonial.id} index={index}>
          <Tilt max={6}>
          <div
            className="relative h-full rounded-2xl border border-[#D4A817]/20 bg-[#FDFBD4] dark:bg-[#151515] p-6 sm:p-7 shadow-glass-light dark:shadow-glass-dark"
          >
            <div className="flex items-end gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.span
                  key={star}
                  initial={{ opacity: 0, scale: 0, rotate: -140 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 320, damping: 15, delay: 0.35 + index * 0.11 + star * 0.07 }}
                  className="flex h-4 w-4 items-center justify-center"
                  style={{ color: testimonial.stars >= star ? '#D4A817' : '#3D3D3D' }}
                >
                  ★
                </motion.span>
              ))}
            </div>
            <p className="mb-6 font-display text-lg leading-relaxed text-[#1A1A1A] dark:text-[#FDFBD4] sm:text-xl">
              ‘{testimonial.quote}’
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                loading="lazy"
                decoding="async"
                width="400"
                height="400"
                className="h-12 w-12 rounded-full object-cover border border-[#D4A817]/20"
              />
              <div>
                <p className="font-display text-sm text-[#1A1A1A] dark:text-[#FDFBD4]">{testimonial.name}</p>
                <p className="text-xs font-body tracking-wider text-[#1A1A1A]/70 dark:text-[#FDFBD4]/60">{testimonial.role}</p>
              </div>
            </div>
          </div>
          </Tilt>
          </StandUp>
        ))}
      </div>
    </section>
  );
}
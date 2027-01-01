import { motion } from 'framer-motion';
import { CountUp, CurtainImage, EASE, LightText, Reveal, RiseText, StandUp, Tilt } from './Motion';
import { salonInterior } from '../data/salon';

export function About() {
  return (
    <section id="about" className="container-luxe scroll-mt-24 py-24 sm:py-32 relative bg-[#FDFBD4] dark:bg-[#0D0D0D]">
      <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <Reveal y={12}><p className="eyebrow mb-3">Scene 04 — The House</p></Reveal>
          <RiseText text="Our Story" className="section-head mb-4" />
          <p className="text-base leading-relaxed text-[#1A1A1A] dark:text-[#FDFBD4]/80 max-w-md">
            Mehak's Makeover was built on the belief that beauty is a form of editorial art. From the first consultation to the final mirror reveal, we compose colour, cut, and texture around you—not the trend.
          </p>
        </div>
      </div>

      <div className="grid gap-12 md:grid-cols-12 items-center">
        <div className="md:col-span-5 order-2">
          <div className="relative h-[520px] rounded-3xl overflow-hidden border border-[#D4A817]/20 shadow-glass-light dark:shadow-glass-dark">
            <CurtainImage src={salonInterior} alt="Salon interior" drift={10} className="h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/40 dark:from-[#0A0A0A]/60 via-transparent" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6 order-1 md:order-2"
        >
          <p className="eyebrow mb-3">Where Hair Meets Art</p>
          <h3 className="font-display text-3xl text-[#1A1A1A] dark:text-[#FDFBD4] sm:text-4xl mb-6">Composed for you.</h3>

          <LightText
            className="mb-6 text-base leading-relaxed text-[#1A1A1A] dark:text-[#FDFBD4]/80"
            text="Our studio in Bandra West combines precision barbering with high-fashion colour technique. Every service begins with a shape test and shade consultation, so the result feels like it was always yours."
          />
          <LightText
            className="mb-8 text-base leading-relaxed text-[#1A1A1A] dark:text-[#FDFBD4]/80"
            text="We use sulfate-free, cruelty-free products and heat tools calibrated to protect your hair's integrity. Effortless style isn't accidental—it's engineered."
          />

          <blockquote className="relative pl-6 font-display text-lg text-[#1A1A1A] dark:text-[#FDFBD4] leading-relaxed md:text-xl">
            <motion.span
              aria-hidden
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1, ease: EASE }}
              className="absolute inset-y-0 left-0 w-1 origin-top bg-[#D4A817]"
            />
            'Great hair doesn't shout. It whispers confidence every time you catch your reflection.'
          </blockquote>
        </motion.div>

        <div className="md:col-span-12 mt-12 md:mt-0 grid gap-6 sm:grid-cols-3 items-end">
          {[
            { label: '8+ Years', value: 'Editorial practice' },
            { label: '2,400+', value: 'Clients styled' },
            { label: '3 Awards', value: 'Salon excellence' }
          ].map((stat, index) => (
            <StandUp key={stat.label} index={index}>
            <Tilt max={7}>
            <div
              className="rounded-2xl border border-[#D4A817]/20 bg-[#FDFBD4] dark:bg-[#151515] p-6 shadow-glass-light dark:shadow-glass-dark"
            >
              <CountUp value={stat.label} className="font-display text-3xl text-[#1A1A1A] dark:text-[#FDFBD4] sm:text-4xl" />
              <p className="mt-1 text-xs font-body uppercase tracking-wider text-[#1A1A1A]/70 dark:text-[#FDFBD4]/60">{stat.value}</p>
            </div>
            </Tilt>
            </StandUp>
          ))}
        </div>
      </div>
    </section>
  );
}
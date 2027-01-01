import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EASE, Reveal, RiseText } from './Motion';
import { useRef, useState } from 'react';
import { services, salonInfo } from '../data/salon';

export function Booking() {
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const ring = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [-180, 260]);
  const [submitted, setSubmitted] = useState(false);
  const [service, setService] = useState(services[0].title);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section ref={sectionRef} id="booking" className="relative scroll-mt-24 py-24 sm:py-32 overflow-hidden bg-[#F5F3C0] dark:bg-[#0A0A0A]">
      <div className="absolute inset-0 z-0 bg-[#F5F3C0] dark:bg-[#0A0A0A]" />
      <div className="absolute inset-0 z-0">
        <motion.div style={{ x: '-50%', y: ring }} className="absolute right-[-10%] top-[-10%] h-[600px] w-[600px] rounded-full border border-[#D4A817]/20" />
      </div>

      <div className="container-luxe relative z-10 grid gap-12 md:grid-cols-2 items-start">
        <div className="flex flex-col justify-center">
          <Reveal y={12}><p className="eyebrow mb-3">Reserve Your Chair</p></Reveal>
          <RiseText text="Appointment Request" className="section-head mb-6" />
          <div className="space-y-5 text-sm text-[#1A1A1A]/80 dark:text-[#FDFBD4]/80 max-w-md">
            <Reveal x={-30} y={0} delay={0.1 * 1} className="flex items-start gap-4">
              <span className="mt-0.5 text-[#8A6700] dark:text-[#D4A817]">📍</span>
              <p className="text-[#1A1A1A]/90 dark:text-[#FDFBD4]/90">{salonInfo.address}</p>
            </Reveal>
            <Reveal x={-30} y={0} delay={0.1 * 2} className="flex items-start gap-4">
              <span className="mt-0.5 text-[#8A6700] dark:text-[#D4A817]">📞</span>
              <a href={`tel:${salonInfo.phone.replace(/\D/g, '')}`} className="-my-3 inline-block py-3 text-[#8A6700] dark:text-[#D4A817] transition hover:underline">{salonInfo.phone}</a>
            </Reveal>
            <Reveal x={-30} y={0} delay={0.1 * 3} className="flex items-start gap-4">
              <span className="mt-0.5 text-[#8A6700] dark:text-[#D4A817]">✉️</span>
              <a href={`mailto:${salonInfo.email}`} className="-my-3 inline-block py-3 text-[#8A6700] dark:text-[#D4A817] transition hover:underline">{salonInfo.email}</a>
            </Reveal>
            <Reveal x={-30} y={0} delay={0.1 * 4} className="flex items-start gap-4">
              <span className="mt-0.5 text-[#8A6700] dark:text-[#D4A817]">🕒</span>
              <p className="text-[#1A1A1A]/80 dark:text-[#FDFBD4]/80">{salonInfo.hours}</p>
            </Reveal>
          </div>
        </div>

        <motion.div
          style={{ transformPerspective: 1200 }}
          initial={{ opacity: 0, x: 70, rotateY: -18 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 1, ease: EASE }}
          className="relative rounded-3xl border border-[#D4A817]/20 bg-[#FDFBD4] dark:bg-[#151515] p-8 sm:p-12 shadow-glass-light dark:shadow-glass-dark"
        >
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 max-w-md">
            <AnimatePresence mode="wait" initial={false}>
            {!submitted ? (
              <motion.div key="form" className="space-y-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35, ease: EASE }}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block mb-1.5 text-xs font-body font-semibold uppercase tracking-wider text-[#1A1A1A]/70 dark:text-[#FDFBD4]/60">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Amara Singh"
                      className="w-full rounded-xl border border-[#D4A817]/30 bg-[#FFFEF2] dark:bg-[#0D0D0D] px-4 py-3 text-base lg:text-sm text-[#1A1A1A] dark:text-[#FDFBD4] focus:outline-none focus:ring-2 focus:ring-[#D4A817]"
                    />
                  </div>
                  <div>
                    <label className="block mb-1.5 text-xs font-body font-semibold uppercase tracking-wider text-[#1A1A1A]/70 dark:text-[#FDFBD4]/60">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. hello@example.com"
                      className="w-full rounded-xl border border-[#D4A817]/30 bg-[#FFFEF2] dark:bg-[#0D0D0D] px-4 py-3 text-base lg:text-sm text-[#1A1A1A] dark:text-[#FDFBD4] focus:outline-none focus:ring-2 focus:ring-[#D4A817]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block mb-1.5 text-xs font-body font-semibold uppercase tracking-wider text-[#1A1A1A]/70 dark:text-[#FDFBD4]/60">Service</label>
                  <select
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    className="w-full rounded-xl border border-[#D4A817]/30 bg-[#FFFEF2] dark:bg-[#0D0D0D] px-4 py-3 text-base lg:text-sm text-[#1A1A1A] dark:text-[#FDFBD4] focus:outline-none focus:ring-2 focus:ring-[#D4A817]"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title} ({s.from})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block mb-1.5 text-xs font-body font-semibold uppercase tracking-wider text-[#1A1A1A]/70 dark:text-[#FDFBD4]/60">Preferred Date</label>
                  <input
                    type="date"
                    required
                    className="w-full rounded-xl border border-[#D4A817]/30 bg-[#FFFEF2] dark:bg-[#0D0D0D] px-4 py-3 text-base lg:text-sm text-[#1A1A1A] dark:text-[#FDFBD4] focus:outline-none focus:ring-2 focus:ring-[#D4A817]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block mb-1.5 text-xs font-body font-semibold uppercase tracking-wider text-[#1A1A1A]/70 dark:text-[#FDFBD4]/60">Message</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about the look you want..."
                    className="w-full rounded-xl border border-[#D4A817]/30 bg-[#FFFEF2] dark:bg-[#0D0D0D] px-4 py-3 text-base lg:text-sm text-[#1A1A1A] dark:text-[#FDFBD4] focus:outline-none focus:ring-2 focus:ring-[#D4A817]"
                  />
                </div>
                <button type="submit" className="btn-gold w-full">
                  Request Appointment
                </button>
              </motion.div>
            ) : (
              <motion.div key="done" className="text-center py-10" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.45, ease: EASE }}>
                <p className="font-display text-xl text-[#1A1A1A] dark:text-[#FDFBD4] mb-2">Request received.</p>
                <p className="text-sm text-[#1A1A1A]/70 dark:text-[#FDFBD4]/60">We'll confirm your appointment within 24 hours.</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-body font-semibold uppercase tracking-wider text-[#8A6700] dark:text-[#D4A817] transition hover:underline"
                >
                  Request another →
                </button>
              </motion.div>
            )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
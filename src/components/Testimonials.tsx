import { motion } from 'framer-motion';
import { testimonials } from '../data/salon';

export function Testimonials() {
  return (
    <section className="container-luxe scroll-mt-24 py-24 sm:py-32 relative overflow-hidden bg-[#FDFBD4] dark:bg-[#0D0D0D]">
      <div className="absolute inset-0 z-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4A817]/15" />
      </div>

      <div className="relative z-10 mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="eyebrow mb-3">Scene 06 — The Client Book</p>
          <h2 className="section-head mb-4">Testimonials</h2>
          <p className="text-sm font-light leading-relaxed tracking-wide text-[#1A1A1A] dark:text-[#FDFBD4]/80 max-w-sm">
            Words from the chairs behind the mirror.
          </p>
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#D4A817]/20 dark:border-[#D4A817]/20 bg-[#FDFBD4] dark:bg-[#151515] p-6 sm:p-7 shadow-glass-light dark:shadow-glass-dark"
          >
            <div className="flex items-end gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className="h-4 w-4 fill-current transition-colors duration-300"
                  style={{ color: testimonial.stars >= star ? '#D4A817' : '#3D3D3D' }}
                >
                  ★
                </span>
              ))}
            </div>
            <p className="mb-6 italic font-baskerville text-lg leading-relaxed text-[#1A1A1A] dark:text-[#FDFBD4] sm:text-xl">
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
                className="h-12 w-12 rounded-full object-cover border border-[#D4A817]/20 dark:border-[#D4A817]/20"
              />
              <div>
                <p className="font-baskerville text-sm font-bold text-[#1A1A1A] dark:text-[#FDFBD4]">{testimonial.name}</p>
                <p className="text-[11px] raleway tracking-wider text-[#1A1A1A]/60 dark:text-[#FDFBD4]/60">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
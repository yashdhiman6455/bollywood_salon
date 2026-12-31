import { motion, AnimatePresence } from 'framer-motion';
import { services, type BookingSelection } from '../data/salon';

interface ServicesProps {
  onBook: (selection?: BookingSelection) => void;
  onScrollToBooking: () => void;
}

interface ServiceCardProps {
  service: ServiceType;
  index: number;
  onBook: (selection?: BookingSelection) => void;
}

type ServiceType = (typeof services)[number];

function ServiceCard({ service, index, onBook }: ServiceCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <motion.article
        whileHover={{ y: -4 }}
        whileTap={{ y: -2 }}
        className="group relative h-full flex flex-col overflow-hidden rounded-2xl border border-[#D4A817]/20 dark:border-[#D4A817]/20 bg-[#FDFBD4] dark:bg-[#151515] shadow-glass-light dark:shadow-glass-dark transition-colors duration-300 hover:border-[#D4A817]/60 dark:hover:border-[#D4A817]/60"
      >
        <div className="relative h-48 overflow-hidden">
          <div className="absolute left-0 top-0 h-0.5 w-full bg-[#D4A817] dark:bg-[#D4A817] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-luxe" />
          <img
            src={service.image}
            alt={service.alt}
            loading="lazy"
            decoding="async"
            width="1200"
            height="800"
            className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full border border-[#D4A817]/30 dark:border-[#D4A817]/30 bg-[#FDFBD4]/90 dark:bg-[#1A1A1A]/90 px-3 py-1 text-[10px] raleway font-semibold uppercase tracking-[0.24em] text-[#1A1A1A] dark:text-[#FDFBD4] backdrop-blur-md">
            {service.from}
          </span>
        </div>

        <div className="flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-baskerville text-xl font-bold italic text-[#1A1A1A] dark:text-[#FDFBD4] sm:text-2xl">{service.title}</h3>
          <p className="mt-3 flex-1 text-sm font-light leading-relaxed tracking-wide text-[#1A1A1A] dark:text-[#FDFBD4]/82">{service.description}</p>
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#D4A817]/20 dark:border-[#D4A817]/20 pt-5">
            <button
              type="button"
              onClick={() => onBook({ service: service.title })}
              className="rounded-full border border-[#D4A817]/30 dark:border-[#D4A817]/30 bg-transparent px-4 py-2 text-[11px] raleway font-semibold uppercase tracking-wider text-[#1A1A1A] dark:text-[#FDFBD4] transition hover:bg-[#D4A817] dark:hover:bg-[#D4A817] hover:text-[#0A0A0A] dark:hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A817]/60"
            >
              Book →
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function Services({ onBook, onScrollToBooking }: ServicesProps) {
  return (
    <section id="services" className="container-luxe scroll-mt-24 py-24 sm:py-32 relative bg-[#FDFBD4] dark:bg-[#0D0D0D]">
      <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="eyebrow mb-3">Scene 02 — The Menu</p>
          <h2 className="section-head mb-4">Services Crafted for You</h2>
          <p className="text-sm font-light leading-relaxed tracking-wide text-[#1A1A1A] dark:text-[#FDFBD4]/80 max-w-sm">
            From precision cuts to bridal editorial, every service is tailored to your texture and tone.
          </p>
        </div>

        <div className="flex gap-2">
          <button type="button" onClick={onScrollToBooking} className="btn-gold px-8 py-3.5 text-sm">
            Book Now
          </button>
          <a href="#portfolio" className="btn-ghost px-8 py-3.5 text-sm">
            View Portfolio
          </a>
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} onBook={onBook} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
import { Magnetic, Reveal, RiseText, StandUp, CurtainImage, Tilt } from './Motion';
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
    <StandUp index={index} className="h-full">
      <Tilt>
      <article
        className="group relative h-full flex flex-col overflow-hidden rounded-2xl border border-[#D4A817]/20 bg-[#FDFBD4] dark:bg-[#151515] shadow-glass-light dark:shadow-glass-dark transition-colors duration-300 hover:border-[#D4A817]/60 dark:hover:border-[#D4A817]/60"
      >
        <div className="relative h-48 overflow-hidden">
          <div className="absolute left-0 top-0 z-10 h-0.5 w-full bg-[#D4A817] dark:bg-[#D4A817] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-luxe" />
          <CurtainImage
            src={service.image}
            alt={service.alt}
            delay={0.2 + index * 0.11}
            className="h-full"
            imgClassName="transition-transform duration-700 ease-luxe group-hover:scale-110"
          />
          <span className="absolute left-4 top-4 rounded-full border border-[#D4A817]/30 bg-[#FDFBD4]/90 dark:bg-[#1A1A1A]/90 px-3 py-1 text-xs font-body font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] dark:text-[#FDFBD4]">
            {service.from}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-display text-xl text-[#1A1A1A] dark:text-[#FDFBD4] sm:text-2xl">{service.title}</h3>
          <p className="mt-3 flex-1 text-base leading-relaxed text-[#1A1A1A] dark:text-[#FDFBD4]/80">{service.description}</p>
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#D4A817]/20 pt-5">
            <button
              type="button"
              onClick={() => onBook({ service: service.title })}
              className="rounded-full border border-[#D4A817]/30 bg-transparent px-5 py-3 text-xs font-body font-semibold uppercase tracking-wider text-[#1A1A1A] dark:text-[#FDFBD4] transition hover:bg-[#D4A817] dark:hover:bg-[#D4A817] hover:text-[#0A0A0A] dark:hover:text-[#0A0A0A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A817]/60"
            >
              Book →
            </button>
          </div>
        </div>
      </article>
      </Tilt>
    </StandUp>
  );
}

export function Services({ onBook, onScrollToBooking }: ServicesProps) {
  return (
    <section id="services" className="container-luxe scroll-mt-24 py-24 sm:py-32 relative bg-[#FDFBD4] dark:bg-[#0D0D0D]">
      <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <Reveal y={12}><p className="eyebrow mb-3">Scene 02 — The Menu</p></Reveal>
          <RiseText text="Services Crafted for You" className="section-head mb-4" />
          <p className="text-base leading-relaxed text-[#1A1A1A] dark:text-[#FDFBD4]/80 max-w-md">
            From precision cuts to bridal editorial, every service is tailored to your texture and tone.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Magnetic>
            <button type="button" onClick={onScrollToBooking} className="btn-gold">
              Book Now
            </button>
          </Magnetic>
          <a href="#portfolio" className="btn-ghost">
            View Portfolio
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} onBook={onBook} />
          ))}
      </div>
    </section>
  );
}
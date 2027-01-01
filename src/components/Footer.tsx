import { salonInfo, services } from '../data/salon';
import { Logo } from './Logo';

const link = 'inline-flex min-h-9 items-center underline-offset-4 hover:underline';

export function Footer() {
  return (
    <footer id="contact" className="overflow-hidden bg-sky pt-24 text-night lg:pt-32">
      <div className="wrap !max-w-none">
        <p className="text-xl lg:text-2xl">Call us to book</p>
        <a
          href={`tel:${salonInfo.phone.replace(/\s/g, '')}`}
          className="display mt-4 block whitespace-nowrap text-[clamp(2rem,10.4vw,13rem)] transition-colors hover:text-[#a83412]"
        >
          {salonInfo.phone}
        </a>

        <div className="grid gap-10 pb-10 pt-20 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr_1fr] lg:pt-28">
          <Logo className="h-12 w-56" />
          <ul>
            {services.map((service) => (
              <li key={service.id}>
                <a href="#services" className={link}>
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
          <address className="not-italic">
            <p className="leading-9">{salonInfo.address}</p>
            <p className="leading-9">{salonInfo.hours}</p>
            <a href={`mailto:${salonInfo.email}`} className={link}>
              {salonInfo.email}
            </a>
          </address>
          <div>
            <a href={salonInfo.instagram} target="_blank" rel="noopener noreferrer" className={link}>
              Instagram
            </a>
            <p className="leading-9">© {new Date().getFullYear()} Bollywood Salon</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

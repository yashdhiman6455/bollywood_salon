import { salonInfo } from '../data/salon';

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-[#D4A817]/20 bg-[#0A0A0A] px-4 pb-12 pt-24 sm:px-6">
      <div aria-hidden className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 select-none font-baskerville text-[260px] font-bold leading-none text-[#D4A817]/5 sm:text-[400px]">
        BS
      </div>

      <div className="container-luxe relative z-10 grid gap-16 pb-14 md:grid-cols-4">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <svg className="h-12 w-12" viewBox="0 0 120 120" fill="none" role="img" aria-label="BS monogram">
              <rect width="120" height="120" rx="28" fill="#0A0A0A" />
              <rect width="120" height="120" rx="28" fill="url(#footerAura)" />
              <rect x="1.5" y="1.5" width="117" height="117" rx="26.5" stroke="#D4A817" strokeOpacity="0.4" strokeWidth="3" />
              <path d="M28 24H47C60 24 67 31 67 41C67 50 61 55 52 56C63 57 71 65 71 77C71 89 60 96 45 96H28V24Z" stroke="#D4A817" strokeWidth="6.5" strokeLinejoin="round" />
              <path d="M88 31C79 20 59 22 55 37C51 51 77 55 81 69C85 84 68 99 50 92C41 89 39 81 39 77" stroke="#D4A817" strokeWidth="6.5" strokeLinecap="round" />
              <path d="M35 58H55" stroke="#FFF8E8" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
              <defs>
                <radialGradient id="footerAura" cx="50%" cy="42%" r="62%">
                  <stop offset="0" stopColor="#D4A817" stopOpacity="0.25" />
                  <stop offset="0.55" stopColor="#A67C00" stopOpacity="0.1" />
                  <stop offset="1" stopColor="#0A0A0A" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>
            <span className="font-baskerville text-xl font-bold italic text-[#FDFBD4]">BOLLYWOOD SALON</span>
          </div>
          <p className="text-sm text-[#FDFBD4]/70 leading-relaxed max-w-sm">
            Editorial hair studio in Bandra West. Where precision meets colour, and every client leaves as the main character.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-[11px] raleway font-semibold uppercase tracking-wider text-[#D4A817]">Services</h4>
          <ul className="space-y-3 text-sm text-[#FDFBD4]/70">
            <li><a href="#services" className="transition hover:text-[#FDFBD4]">Cut &amp; Style</a></li>
            <li><a href="#services" className="transition hover:text-[#FDFBD4]">Colour</a></li>
            <li><a href="#services" className="transition hover:text-[#FDFBD4]">Treatments</a></li>
            <li><a href="#services" className="transition hover:text-[#FDFBD4]">Bridal</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[11px] raleway font-semibold uppercase tracking-wider text-[#D4A817]">Visit</h4>
          <ul className="space-y-3 text-sm text-[#FDFBD4]/70">
            <li>{salonInfo.address}</li>
            <li>{salonInfo.hours}</li>
            <li><a href={`tel:${salonInfo.phone.replace(/\D/g, '')}`} className="text-[#D4A817] transition hover:text-[#FDFBD4]">{salonInfo.phone}</a></li>
            <li><a href={`mailto:${salonInfo.email}`} className="text-[#D4A817] transition hover:text-[#FDFBD4]">{salonInfo.email}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[11px] raleway font-semibold uppercase tracking-wider text-[#D4A817]">Follow</h4>
          <ul className="space-y-3 text-sm text-[#FDFBD4]/70">
            <li><a href="https://www.instagram.com/bollywoodsalon" target="_blank" rel="noopener noreferrer" className="transition hover:text-[#FDFBD4]">Instagram @bollywoodsalon</a></li>
            <li><a href="#portfolio" className="transition hover:text-[#FDFBD4]">Portfolio</a></li>
            <li><a href="#team" className="transition hover:text-[#FDFBD4]">The Team</a></li>
            <li><a href="#about" className="transition hover:text-[#FDFBD4]">Our Story</a></li>
          </ul>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-3 border-t border-[#D4A817]/10 pt-8 text-xs text-[#FDFBD4]/60 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Bollywood Salon. All rights reserved.</span>
        <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4A817]">Editorial hair studio</span>
      </div>
    </footer>
  );
}
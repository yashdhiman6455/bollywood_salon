import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { salonInfo } from '../data/salon';
import { Reveal } from './Motion';

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const rise = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : ['55%', '0%']);
  return (
    <footer ref={ref} id="contact" className="relative overflow-hidden border-t border-[#D4A817]/20 bg-[#0A0A0A] px-4 pb-12 pt-24 sm:px-6">
      <motion.div aria-hidden style={{ x: '-50%', y: rise }} className="pointer-events-none absolute -bottom-16 left-1/2 select-none font-display text-[260px] leading-none text-[#D4A817]/5 sm:text-[400px]">
        MM
      </motion.div>

      <div className="container-luxe relative z-10 grid gap-10 pb-14 sm:gap-16 md:grid-cols-4">
        <Reveal className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <img
              src="/mehak.png"
              alt="Mehak's Makeover logo"
              className="h-12 w-12"
              role="img"
              aria-label="Mehak's Makeover logo"
            />
            <span className="font-display text-xl text-[#FDFBD4]">Mehak's Makeover</span>
          </div>
          <p className="text-sm text-[#FDFBD4]/70 leading-relaxed max-w-md">
            Editorial beauty studio. Where precision meets artistry, and every client leaves as the main character.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h4 className="mb-4 text-xs font-body font-semibold uppercase tracking-wider text-[#D4A817]">Services</h4>
          <ul className="space-y-0.5 text-sm sm:space-y-3 text-[#FDFBD4]/70">
            <li><a href="#services" className="inline-block py-3 transition hover:text-[#FDFBD4] sm:py-0">Cut &amp; Style</a></li>
            <li><a href="#services" className="inline-block py-3 transition hover:text-[#FDFBD4] sm:py-0">Colour</a></li>
            <li><a href="#services" className="inline-block py-3 transition hover:text-[#FDFBD4] sm:py-0">Treatments</a></li>
            <li><a href="#services" className="inline-block py-3 transition hover:text-[#FDFBD4] sm:py-0">Bridal</a></li>
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h4 className="mb-4 text-xs font-body font-semibold uppercase tracking-wider text-[#D4A817]">Visit</h4>
          <ul className="space-y-0.5 text-sm sm:space-y-3 text-[#FDFBD4]/70">
            <li className="py-1.5 sm:py-0">{salonInfo.address}</li>
            <li className="py-1.5 sm:py-0">{salonInfo.hours}</li>
            <li><a href={`tel:${salonInfo.phone.replace(/\D/g, '')}`} className="inline-block py-3 text-[#D4A817] transition hover:text-[#FDFBD4] sm:py-0">{salonInfo.phone}</a></li>
            <li><a href={`mailto:${salonInfo.email}`} className="inline-block py-3 text-[#D4A817] transition hover:text-[#FDFBD4] sm:py-0">{salonInfo.email}</a></li>
          </ul>
        </Reveal>

        <Reveal delay={0.3}>
          <h4 className="mb-4 text-xs font-body font-semibold uppercase tracking-wider text-[#D4A817]">Follow</h4>
          <ul className="space-y-0.5 text-sm sm:space-y-3 text-[#FDFBD4]/70">
            <li><a href="https://www.instagram.com/mehaksmakeover" target="_blank" rel="noopener noreferrer" className="inline-block py-3 transition hover:text-[#FDFBD4] sm:py-0">Instagram @mehaksmakeover</a></li>
            <li><a href="#portfolio" className="inline-block py-3 transition hover:text-[#FDFBD4] sm:py-0">Portfolio</a></li>
            <li><a href="#team" className="inline-block py-3 transition hover:text-[#FDFBD4] sm:py-0">The Team</a></li>
            <li><a href="#about" className="inline-block py-3 transition hover:text-[#FDFBD4] sm:py-0">Our Story</a></li>
          </ul>
        </Reveal>
      </div>

      <div className="relative z-10 flex flex-col gap-3 border-t border-[#D4A817]/10 pt-8 text-xs text-[#FDFBD4]/60 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Mehak's Makeover. All rights reserved.</span>
        <span className="text-xs uppercase tracking-[0.12em] text-[#D4A817]">Editorial beauty studio</span>
      </div>
    </footer>
  );
}
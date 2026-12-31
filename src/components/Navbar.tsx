import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';
import { Logo, Wordmark } from './Logo';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#team', label: 'Team' },
  { href: '#about', label: 'About' }
];

interface NavbarProps {
  onBook: () => void;
}

export function Navbar({ onBook }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[70] px-4 sm:px-6 pt-4"
      style={{ background: 'transparent' }}
    >
      <div className={`relative mx-auto max-w-7xl px-3 py-2.5 z-[10] transition-all duration-500 ease-luxe ${
        scrolled
          ? theme === 'dark'
            ? 'bg-[#0D0D0D]/95 border-b border-white/10 backdrop-blur-2xl'
            : 'bg-[#FDFBD4]/95 border-b border-[#D4A817]/20 backdrop-blur-xl'
          : 'bg-transparent border-b border-transparent'
      }`}>
        <nav className="flex max-w-7xl items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a href="#hero" className="flex items-center gap-2.5" aria-label="Bollywood Salon home">
              <Logo className="h-9 w-9 shrink-0" theme={theme} />
              <Wordmark theme={theme} className="hidden sm:block" />
            </a>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] raleway font-medium uppercase tracking-wider transition-colors text-[#FDFBD4] dark:text-[#FDFBD4] hover:text-[#D4A817] dark:hover:text-[#D4A817] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A817]/60"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={onBook}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-current bg-transparent text-[#FDFBD4] transition-colors hover:bg-current hover:text-[#0A0A0A] dark:hover:bg-[#FDFBD4] dark:hover:text-[#0A0A0A]"
              aria-label="Book now"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </motion.button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-current bg-transparent text-[#FDFBD4] transition-colors hover:bg-current hover:text-[#0A0A0A] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl border border-[#D4A817]/20 dark:border-[#D4A817]/20 bg-[#FDFBD4]/95 dark:bg-[#0D0D0D]/95 p-3 shadow-glass-light dark:shadow-glass-dark backdrop-blur-xl md:hidden"
      >
        {[
          { href: '#services', label: 'Services' },
          { href: '#portfolio', label: 'Portfolio' },
          { href: '#team', label: 'Team' },
          { href: '#about', label: 'About' }
        ].map((link, index) => (
          <motion.a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * index }}
            className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-baskerville text-lg text-[#1A1A1A] dark:text-[#FDFBD4] transition hover:bg-[#FDFBD4]/50 dark:hover:bg-[#FDFBD4]/10 hover:text-[#D4A817] dark:hover:text-[#D4A817]"
          >
            {link.label}
            <span className="text-[#D4A817] dark:text-[#D4A817]" aria-hidden>↗</span>
          </motion.a>
        ))}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onBook();
          }}
          className="btn-gold mt-2 w-full"
        >
          Book Your Appointment
        </button>
      </motion.div>
    </motion.nav>
  );
}
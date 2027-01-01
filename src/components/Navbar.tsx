import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';
import { Logo, Wordmark } from './Logo';

const links = [
  { href: '#services', label: 'SERVICES' },
  { href: '#portfolio', label: 'PORTFOLIO' },
  { href: '#team', label: 'TEAM' },
  { href: '#about', label: 'ABOUT' }
];

interface NavbarProps {
  onBook: () => void;
}

export function Navbar({ onBook }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme } = useTheme();

  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const still = useReducedMotion();
  const { scrollY } = useScroll();

  // The bar steps aside while reading down and returns on the way up.
  useMotionValueEvent(scrollY, 'change', (now) => {
    const before = scrollY.getPrevious() ?? 0;
    setScrolled(now > 60);
    // A jump straight from the top is the browser restoring its place after a refresh.
    if (before === 0 && now > 400) return;
    if (Math.abs(now - before) > 3) setHidden(!still && now > before && now > 400);
  });

  useEffect(() => {
    setScrolled(window.scrollY > 60);
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        const href = `#${entry.target.id}`;
        setActive((was) => (entry.isIntersecting ? href : was === href ? '' : was));
      }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    links.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) watcher.observe(section);
    });
    return () => watcher.disconnect();
  }, []);

  // Over the dark hero photo the bar is always light on dark; once it has its own panel it follows the theme.
  const onCream = scrolled && theme === 'light';
  const tone = onCream ? 'text-[#1A1A1A]' : 'text-[#FDFBD4]';
  const iconButton = `flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[#D4A817] hover:bg-[#D4A817] hover:text-[#0A0A0A] ${tone} ${onCream ? 'border-[#1A1A1A]/30' : 'border-[#FDFBD4]/30'}`;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden && !menuOpen ? -110 : 0, opacity: 1 }}
      onFocusCapture={() => setHidden(false)}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[70] px-2 sm:px-6 pt-3 sm:pt-4"
      style={{ background: 'transparent' }}
    >
      <div className={`relative mx-auto max-w-7xl px-3 py-2.5 z-[10] transition-all duration-500 ease-luxe ${
        scrolled
          ? theme === 'dark'
            ? 'bg-[#0D0D0D]/95 border-b border-white/10'
            : 'bg-[#FDFBD4]/95 border-b border-[#D4A817]/20'
          : 'bg-transparent border-b border-transparent'
      }`}>
        <nav className="flex max-w-7xl items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a href="#hero" className="-my-1 flex items-center gap-2.5 py-1" aria-label="Mehak's Makeover home">
              <Logo className="h-9 w-9 shrink-0" theme={onCream ? 'light' : 'dark'} />
              <Wordmark theme={onCream ? 'light' : 'dark'} showSubtitle className="hidden sm:block" />
            </a>
          </div>

          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? 'true' : undefined}
                className={`nav-link text-[12px] font-body font-medium uppercase tracking-wider transition-colors ${tone} ${onCream ? 'hover:text-[#8A6700]' : 'hover:text-[#D4A817]'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A817]/60`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle className={`${tone} ${onCream ? 'border-[#1A1A1A]/30' : 'border-[#FDFBD4]/30'}`} />
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={onBook}
              className={iconButton}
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
              className={`${iconButton} md:hidden`}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
      {menuOpen && (
      <motion.div
        id="mobile-menu"
        initial={{ opacity: 0, y: -14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl border border-[#D4A817]/20 dark:border-[#D4A817]/20 bg-[#FDFBD4]/95 dark:bg-[#0D0D0D]/95 p-3 shadow-glass-light dark:shadow-glass-dark backdrop-blur-xl md:hidden"
      >
        {links.map((link, index) => (
          <motion.a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * index }}
            className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg text-[#1A1A1A] dark:text-[#FDFBD4] transition hover:bg-[#FDFBD4]/50 dark:hover:bg-[#FDFBD4]/10 hover:text-[#D4A817] dark:hover:text-[#D4A817]"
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
      )}
      </AnimatePresence>
    </motion.nav>
  );
}
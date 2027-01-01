import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { Logo } from './Logo';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#look', label: 'Find your look' },
  { href: '#portfolio', label: 'Our work' },
  { href: '#team', label: 'Team' },
  { href: '#contact', label: 'Contact' }
];

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 text-ice transition-colors duration-300',
        scrolled || open ? 'bg-night' : 'bg-transparent'
      )}
    >
      <nav aria-label="Main" className="wrap flex h-[4.5rem] items-center justify-between gap-6 max-[339px]:gap-2">
        <a href="#top" aria-label="Bollywood Salon, back to top">
          <Logo className="h-9 w-40 max-[339px]:w-28" />
        </a>
        <div className="ml-auto hidden items-center gap-8 xl:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="font-medium transition-colors hover:text-tomato">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:text-tomato"
          >
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>
          <a href="#booking" className="btn-tomato !hidden !min-h-[2.75rem] !px-5 !text-base sm:!inline-flex">
            Book a chair
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center xl:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden xl:hidden"
          >
            <div className="wrap flex flex-col pb-8 pt-2">
              {[...links, { href: '#booking', label: 'Book a chair' }].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-2.5 display text-4xl"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

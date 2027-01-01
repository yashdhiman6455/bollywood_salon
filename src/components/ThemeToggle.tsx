import { AnimatePresence, motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { EASE } from './Motion';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const Icon = theme === 'light' ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        toggle({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
      }}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      className={`flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border transition-colors hover:border-[#D4A817] hover:bg-[#D4A817] hover:text-[#0A0A0A] ${className}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 26, rotate: -70, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -26, rotate: 70, opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <Icon className="h-5 w-5" />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

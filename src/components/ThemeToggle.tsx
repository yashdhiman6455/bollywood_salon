import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FDFBD4]/30 dark:border-[#FDFBD4]/30 bg-transparent text-[#FDFBD4] transition-colors hover:bg-[#FDFBD4]/20 hover:text-[#0A0A0A] dark:hover:bg-[#FDFBD4]/20 dark:hover:text-[#0A0A0A]"
    >
      {theme === 'light' ? (
        <Moon className="h-5 w-5 dark:hidden" />
      ) : (
        <Sun className="h-5 w-5 hidden dark:block" />
      )}
    </button>
  );
}
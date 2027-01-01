import { cn } from '../lib/utils';

interface LogoProps {
  className?: string;
  theme: 'light' | 'dark';
}

export function Logo({ className = 'h-10 w-10', theme }: LogoProps) {
  return (
    <img
      src="/mehak.png"
      alt="Mehak's Makeover logo"
      className={cn(className, 'logo-link', theme === 'dark' ? 'drop-shadow-lg' : '')}
      role="img"
      aria-label="Mehak's Makeover logo"
    />
  );
}

export function Wordmark({ className = '', theme, showSubtitle = false }: { className?: string; theme: 'light' | 'dark'; showSubtitle?: boolean }) {
  return (
    <div className={cn(className, 'flex-col leading-none sm:flex')}>
      <span className={`font-display text-[15px] tracking-[0.12em] ${theme === 'dark' ? 'text-gold' : 'text-ink'}`}>MEHAK'S</span>
      <span className={`mt-1 text-xs font-body tracking-[0.12em] uppercase ${theme === 'dark' ? 'text-zinc-400' : 'text-muted'}`}>MAKEOVER</span>
      {showSubtitle && (
        <span className={`mt-0.5 text-[10px] font-body tracking-[0.2em] uppercase ${theme === 'dark' ? 'text-zinc-500' : 'text-muted/70'}`}>
          SALON | MAKEUP STUDIO | ACADEMY
        </span>
      )}
    </div>
  );
}

export function HeroLockup({ className = '', theme }: { className?: string; theme: 'light' | 'dark' }) {
  return (
    <div className={cn(className, 'flex items-center gap-4')}>
      <img
        src="/mehak.png"
        alt="Mehak's Makeover"
        className="h-14 w-14 sm:h-16 sm:w-16 shrink-0"
        role="img"
        aria-label="Mehak's Makeover emblem"
      />
      <div className="flex flex-col leading-tight">
        <span className={`font-display text-2xl sm:text-3xl md:text-4xl tracking-[0.02em] ${theme === 'dark' ? 'text-gold' : 'text-ink'}`}>
          MEHAK'S MAKEOVER
        </span>
        <span className={`mt-1 text-xs font-body tracking-[0.15em] uppercase ${theme === 'dark' ? 'text-zinc-400' : 'text-muted'}`}>
          SALON | MAKEUP STUDIO | ACADEMY
        </span>
      </div>
    </div>
  );
}

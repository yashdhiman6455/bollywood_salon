import { cn } from '../lib/utils';

interface LogoProps {
  className?: string;
  theme: 'light' | 'dark';
}

export function Logo({ className = 'h-10 w-10', theme }: LogoProps) {
  return (
    <svg className={cn(className, 'logo-link', theme === 'dark' ? 'drop-shadow-lg' : '')} viewBox="0 0 120 120" fill="none" role="img" aria-label="BS monogram">
      {theme === 'dark' && (
        <>
          <rect width="120" height="120" rx="28" fill="#050505" />
          <rect width="120" height="120" rx="28" fill="url(#aura)" />
        </>
      )}
      <rect x="1.5" y="1.5" width="117" height="117" rx="26.5" stroke="#8b5a3c" strokeOpacity={theme === 'dark' ? 0.4 : 0.6} strokeWidth="3" />
      <path
        d="M28 24H47C60 24 67 31 67 41C67 50 61 55 52 56C63 57 71 65 71 77C71 89 60 96 45 96H28V24Z"
        stroke={theme === 'dark' ? '#d4a574' : '#5c4033'}
        strokeWidth="6.5"
        strokeLinejoin="round"
      />
      <path
        d="M88 31C79 20 59 22 55 37C51 51 77 55 81 69C85 84 68 99 50 92C41 89 39 81 39 77"
        stroke={theme === 'dark' ? '#d4a574' : '#5c4033'}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path d="M35 58H55" stroke="#fff8f0" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <defs>
        <radialGradient id="aura" cx="50%" cy="42%" r="62%">
          <stop offset="0" stopColor="#8b5a3c" stopOpacity="0.25" />
          <stop offset="0.55" stopColor="#a67c52" stopOpacity="0.1" />
          <stop offset="1" stopColor="#050505" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function Wordmark({ className = '', theme }: { className?: string; theme: 'light' | 'dark' }) {
  return (
    <div className={cn(className, 'flex-col leading-none sm:flex')}>
      <span className={`font-baskerville text-sm font-bold tracking-[0.22em] ${theme === 'dark' ? 'text-gold' : 'text-ink'}`}>BOLLYWOOD</span>
      <span className={`mt-1 text-[9px] raleway tracking-[0.42em] uppercase ${theme === 'dark' ? 'text-zinc-400' : 'text-muted'}`}>SALON</span>
    </div>
  );
}

import { cn } from '../lib/utils';

/** The salon's lettering in the current text colour. Size it with h- and w-. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Bollywood Salon"
      className={cn(
        'block bg-current',
        className
      )}
      style={{ mask: 'url(logo-gold.webp) left center / contain no-repeat' }}
    />
  );
}

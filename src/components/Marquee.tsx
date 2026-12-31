import { marqueeItems } from '../data/salon';

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section aria-label="Services ribbon" className="relative z-10 select-none overflow-hidden border-y border-line/40 dark:border-white/10 bg-parchment dark:bg-obsidian py-6">
      <div className="flex w-max raleway text-xs font-semibold uppercase tracking-[0.4em] text-cocoa dark:text-amber sm:text-sm animate-[marquee_20s_linear_infinite]">
        {items.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6">
            <span className="whitespace-nowrap">{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber dark:bg-amber" />
          </div>
        ))}
      </div>
    </section>
  );
}
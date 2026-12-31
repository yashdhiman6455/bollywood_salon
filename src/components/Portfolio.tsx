import { portfolio } from '../data/salon';

export function Portfolio() {
  const items = [...portfolio, ...portfolio];

  return (
    <section id="portfolio" className="container-luxe scroll-mt-24 py-24 sm:py-32 relative overflow-hidden bg-[#FDFBD4] dark:bg-[#0D0D0D]">
      <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="eyebrow mb-3">Scene 03 — The Archive</p>
          <h2 className="section-head mb-4">Portfolio</h2>
          <p className="text-sm font-light leading-relaxed tracking-wide text-[#1A1A1A] dark:text-[#FDFBD4]/80 max-w-sm">
            A continuous scroll of editorial transformations. Follow us @bollywoodsalon for daily inspiration.
          </p>
        </div>
      </div>

      <div
        className="relative flex items-center gap-8 py-20 sm:py-28 sm:gap-12 overflow-hidden"
        onMouseEnter={(e) => {
          const track = e.currentTarget.querySelector('.marquee-track');
          if (track) track.classList.add('paused');
        }}
        onMouseLeave={(e) => {
          const track = e.currentTarget.querySelector('.marquee-track');
          if (track) track.classList.remove('paused');
        }}
      >
        <div className="marquee-track flex gap-8 sm:gap-12 animate-[marquee_24s_linear_infinite]">
          {items.map((item) => (
            <div key={item.id} className="shrink-0 w-[260px] sm:w-[320px] rounded-2xl overflow-hidden border border-[#D4A817]/20 dark:border-[#D4A817]/20 bg-[#FDFBD4] dark:bg-[#151515] shadow-glass-light dark:shadow-glass-dark group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-accent dark:hover:shadow-[0_0_40px_rgba(212,168,23,0.4)]">
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                decoding="async"
                width="900"
                height="1200"
                className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
              />
              <div className="p-4">
                <p className="text-[11px] raleway font-semibold uppercase tracking-wider text-[#D4A817]">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
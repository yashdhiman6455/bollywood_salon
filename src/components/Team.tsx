import { CurtainImage, Reveal, RiseText, StandUp, Tilt } from './Motion';
import { team } from '../data/salon';

export function Team() {
  return (
    <section id="team" className="container-luxe scroll-mt-24 py-24 sm:py-32 relative bg-[#FDFBD4] dark:bg-[#0D0D0D]">
      <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <Reveal y={12}><p className="eyebrow mb-3">Scene 05 — The Atelier</p></Reveal>
          <RiseText text="Meet the Team" className="section-head mb-4" />
          <p className="text-base leading-relaxed text-[#1A1A1A] dark:text-[#FDFBD4]/80 max-w-md">
            The artists behind the look, from first consultation to final mirror reveal.
          </p>
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((member, index) => (
          <StandUp key={member.id} index={index}>
          <Tilt max={7}>
          <div
            className="group relative h-full rounded-3xl overflow-hidden border border-[#D4A817]/20 bg-[#FDFBD4] dark:bg-[#151515] shadow-glass-light dark:shadow-glass-dark transition-all duration-500 hover:shadow-accent dark:hover:shadow-[0_0_40px_rgba(212,168,23,0.3)]"
          >
            <div className="relative h-64 overflow-hidden">
              <CurtainImage
                src={member.image}
                alt={member.name}
                delay={0.2 + index * 0.11}
                className="h-full"
                imgClassName="object-[center_25%] transition-transform duration-700 ease-luxe group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/20 dark:from-[#0A0A0A]/50 via-transparent" />
              <span className="absolute left-4 bottom-4 rounded-full border border-[#D4A817]/30 bg-[#FDFBD4]/90 dark:bg-[#1A1A1A]/90 px-3 py-1 text-xs font-body font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] dark:text-[#FDFBD4]">
                {member.specialty}
              </span>
            </div>
            <div className="p-6">
              <h4 className="font-display text-xl text-[#1A1A1A] dark:text-[#FDFBD4]">{member.name}</h4>
              <p className="mt-1 text-xs font-body font-medium uppercase tracking-wider text-[#8A6700] dark:text-[#D4A817]">{member.role}</p>
              <p className="mt-3 text-base leading-relaxed text-[#1A1A1A]/70 dark:text-[#FDFBD4]/70">{member.bio}</p>
              <a
                href={`https://www.instagram.com/${member.handle.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="-mb-3 mt-1 py-3 inline-flex items-center gap-1.5 text-xs font-body font-semibold uppercase tracking-wider text-[#8A6700] dark:text-[#D4A817] transition hover:underline"
              >
                {member.handle}
              </a>
            </div>
          </div>
          </Tilt>
          </StandUp>
        ))}
      </div>
    </section>
  );
}
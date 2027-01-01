import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { team } from '../data/salon';
import { cn } from '../lib/utils';

const STEPS = 14;

/**
 * Outline of a sheet curling up into place. `bend` runs from 1 (the lower half
 * flares out towards you) to 0 (flat).
 */
function sheet(bend: number) {
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= STEPS; i++) {
    const y = i / STEPS;
    const inset = bend * 11 * (1 - Math.pow(y, 2.4));
    left.unshift(`${inset}% ${y * 100}%`);
    right.push(`${100 - inset}% ${y * 100}%`);
  }
  return `polygon(${[...right, ...left].join(',')})`;
}

const places = ['lg:col-span-6', 'lg:col-span-4 lg:col-start-9 lg:mt-56', 'lg:col-span-4 lg:col-start-2 lg:-mt-20', 'lg:col-span-5 lg:col-start-8 lg:mt-10'];
const shapes = ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-[3/4]', 'aspect-square'];

function Member({ index }: { index: number }) {
  const member = team[index];
  const ref = useRef<HTMLLIElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 25%'] });
  const clipPath = useTransform(scrollYProgress, (at) => sheet(1 - at));
  const rotateX = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <li ref={ref} className={cn('[perspective:1000px]', places[index])}>
      <motion.div
        style={still ? undefined : { clipPath, rotateX }}
        className={cn('origin-bottom overflow-hidden', shapes[index])}
      >
        <motion.img
          src={member.image}
          alt={member.name}
          loading="lazy"
          width={720}
          height={960}
          style={still ? undefined : { scale }}
          className="h-full w-full object-cover"
        />
      </motion.div>
      <h3 className="display mt-5 text-[clamp(2rem,1.5rem+1.6vw,3.25rem)]">{member.name}</h3>
      <p className="mt-2 text-xl font-semibold">{member.role}</p>
      <p className="mt-1 max-w-[24rem] text-soft">{member.bio}</p>
      <a
        href={`https://www.instagram.com/${member.handle.slice(1)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline"
      >
        {member.handle}
      </a>
    </li>
  );
}

export function Team() {
  return (
    <section id="team" className="overflow-hidden bg-page pb-28 text-ink lg:pb-44">
      <div className="wrap">
        <h2 className="title">The people behind the chairs</h2>
        <ul className="mt-14 grid gap-x-8 gap-y-20 lg:grid-cols-12">
          {team.map((member, index) => (
            <Member key={member.id} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}

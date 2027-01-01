import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';

const statement =
  'Sit down, tell us what you want, or tell us you have no idea. We’ll look at your hair, your face and your week, then get to work.';

function Word({ text, index, count, progress }: { text: string; index: number; count: number; progress: MotionValue<number> }) {
  const at = (index / count) * 0.85;
  const opacity = useTransform(progress, [at, at + 0.12], [0.16, 1]);
  return <motion.span style={{ opacity }}>{text} </motion.span>;
}

/** The statement lights up as you read it; the mirror swings to face you. */
export function House() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const mirrorRef = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: read } = useScroll({ target: textRef, offset: ['start 85%', 'end 45%'] });
  const { scrollYProgress: swing } = useScroll({ target: mirrorRef, offset: ['start end', 'center center'] });
  const rotateY = useTransform(swing, [0, 1], [-62, 0]);
  const x = useTransform(swing, [0, 1], ['-9%', '0%']);
  const words = statement.split(' ');

  return (
    <section id="about" className="overflow-hidden bg-page py-28 text-ink lg:py-44">
      <div className="wrap">
        <p ref={textRef} className="display max-w-[17em] text-[clamp(2.1rem,1.1rem+4.3vw,5.25rem)] !leading-[1.02]">
          {still
            ? statement
            : words.map((word, index) => (
                <Word key={index} text={word} index={index} count={words.length} progress={read} />
              ))}
        </p>

        <div className="mt-24 grid items-end gap-14 lg:mt-36 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div ref={mirrorRef} className="w-full max-w-[32rem] [perspective:1200px] lg:ml-[8%]">
            <motion.div
              style={still ? undefined : { rotateY }}
              className="overflow-hidden rounded-[2.5rem] bg-white p-3 shadow-[0_0_0_5px_#b8c6c8,0_40px_90px_-20px_rgba(7,28,32,0.55)]"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-[1.9rem]">
                <motion.img
                  src="photos/shop.jpg"
                  alt="Styling chairs in front of round mirrors on a dark wall"
                  loading="lazy"
                  width={1500}
                  height={1000}
                  style={still ? undefined : { x }}
                  className="h-full w-[118%] max-w-none object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
          <div className="max-w-[28rem] space-y-6 text-xl leading-normal lg:pb-10 lg:text-2xl lg:leading-snug">
            <p>Our products are sulphate-free and cruelty-free, so they’re kind to your scalp and your colour.</p>
            <p className="text-soft">Eight years in Bandra, more than 2,400 clients and three salon awards.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

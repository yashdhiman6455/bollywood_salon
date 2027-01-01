import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { cn } from '../lib/utils';
import { useScene } from '../hooks/useScene';
import type { Look } from '../three/scenes';

const people: { id: Look['who']; name: string }[] = [
  { id: 'her', name: 'Women' },
  { id: 'him', name: 'Men' }
];

const herStyles: { id: Look['herStyle']; name: string }[] = [
  { id: 'waves', name: 'Long waves' },
  { id: 'lob', name: 'Sleek lob' },
  { id: 'bob', name: 'Bob with fringe' },
  { id: 'curls', name: 'Curls' },
  { id: 'bun', name: 'High bun' }
];

const hisStyles: { id: Look['hisStyle']; name: string }[] = [
  { id: 'quiff', name: 'Quiff' },
  { id: 'crop', name: 'Textured crop' },
  { id: 'slick', name: 'Slick back' },
  { id: 'curls', name: 'Curls' },
  { id: 'buzz', name: 'Buzz cut' }
];

const beards: { id: Look['beard']; name: string }[] = [
  { id: 'clean', name: 'Clean shave' },
  { id: 'stubble', name: 'Stubble' },
  { id: 'short', name: 'Short beard' },
  { id: 'full', name: 'Full beard' }
];

const shades: Look['shade'][] = [
  { id: 'night', name: 'Kajal black', root: '#0a0708', tip: '#171012' },
  { id: 'coffee', name: 'Filter coffee', root: '#1f0e08', tip: '#5a2e18' },
  { id: 'henna', name: 'Henna', root: '#3a0f05', tip: '#a53a10' },
  { id: 'honey', name: 'Honey balayage', root: '#2b150b', tip: '#d99a4a' },
  { id: 'silver', name: 'Silver', root: '#2c2a30', tip: '#b9b4bd' }
];

interface LookBuilderProps {
  onBook: (look: string, service: string) => void;
}

interface ChoiceProps<T extends string> {
  label: string;
  options: { id: T; name: string }[];
  value: T;
  onChange: (id: T) => void;
}

function Choice<T extends string>({ label, options, value, onChange }: ChoiceProps<T>) {
  return (
    <fieldset>
      <legend className="mb-2.5 font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.id}
            className={cn(
              'relative flex min-h-11 cursor-pointer items-center rounded-full border-2 border-night px-5 font-medium transition-colors focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-night',
              value === option.id ? 'bg-night text-ice' : 'hover:bg-night/10'
            )}
          >
            <input
              type="radio"
              name={label}
              className="sr-only"
              checked={value === option.id}
              onChange={() => onChange(option.id)}
            />
            {option.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function LookBuilder({ onBook }: LookBuilderProps) {
  const [look, setLook] = useState<Look>({ who: 'her', herStyle: 'waves', hisStyle: 'quiff', beard: 'stubble', shade: shades[1] });
  const [split, setSplit] = useState(0.5);
  const lookRef = useRef(look);
  const splitRef = useRef(split);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const { canvasRef, stageRef, ready } = useScene((scenes, canvas) =>
    scenes.mountLook(canvas, () => lookRef.current, () => splitRef.current)
  );

  const change = (next: Partial<Look>) => {
    const merged = { ...look, ...next };
    lookRef.current = merged;
    setLook(merged);
    stageRef.current?.refresh();
  };

  const slide = (value: number) => {
    splitRef.current = Math.min(1, Math.max(0, value));
    setSplit(splitRef.current);
    stageRef.current?.refresh();
  };

  const fromPointer = (event: PointerEvent) => {
    const rect = frameRef.current!.getBoundingClientRect();
    slide((event.clientX - rect.left) / rect.width);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const steps: Record<string, number> = { ArrowLeft: split - 0.05, ArrowRight: split + 0.05, Home: 0, End: 1 };
    if (!(event.key in steps)) return;
    event.preventDefault();
    slide(steps[event.key]);
  };

  const isHer = look.who === 'her';
  const styleName = isHer
    ? herStyles.find((item) => item.id === look.herStyle)!.name
    : `${hisStyles.find((item) => item.id === look.hisStyle)!.name}, ${beards.find((item) => item.id === look.beard)!.name.toLowerCase()}`;
  const name = `${styleName}, ${look.shade.name}`;

  return (
    <section id="look" className="overflow-hidden bg-ice text-night">
      <div className="wrap grid items-center gap-x-12 gap-y-4 lg:min-h-[100svh] lg:grid-cols-[1.05fr_1fr]">
        <div
          ref={frameRef}
          className="relative -mx-5 h-[62svh] min-h-[24rem] touch-pan-y select-none sm:mx-0 lg:h-[100svh]"
          onPointerDown={(event) => {
            dragging.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            fromPointer(event);
          }}
          onPointerMove={(event) => dragging.current && fromPointer(event)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 bg-[#bccfcd]"
            style={{ width: `${split * 100}%` }}
          />
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`3D preview: ${name}`}
            className={cn('absolute inset-0 h-full w-full transition-opacity duration-700', !ready && 'opacity-0')}
          />
          <span className="pointer-events-none absolute bottom-6 left-6 rounded-full bg-night px-4 py-1 font-semibold text-ice" style={{ opacity: split > 0.2 ? 1 : 0 }}>
            Before
          </span>
          <span className="pointer-events-none absolute bottom-6 right-6 rounded-full bg-night px-4 py-1 font-semibold text-ice" style={{ opacity: split < 0.8 ? 1 : 0 }}>
            After
          </span>
          <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-night" style={{ left: `${split * 100}%` }}>
            <div
              role="slider"
              tabIndex={0}
              aria-label="Compare before and after"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(split * 100)}
              onKeyDown={onKeyDown}
              className="pointer-events-auto absolute left-1/2 top-[78%] grid h-14 w-14 -translate-x-1/2 cursor-ew-resize place-items-center rounded-full bg-night text-ice"
            >
              <MoveHorizontal className="h-6 w-6" aria-hidden />
            </div>
          </div>
        </div>

        <div className="pb-20 pt-8 lg:py-24">
          <h2 className="title max-w-[8em]">Try it before you sit down</h2>
          <p className="mt-5 max-w-[30rem] text-xl leading-snug">
            Pick a style and a shade. Drag the line to compare before and after.
          </p>
          <div className="mt-8 space-y-6">
            <Choice label="Who is it for?" options={people} value={look.who} onChange={(who) => change({ who })} />
            {isHer ? (
              <Choice label="Style" options={herStyles} value={look.herStyle} onChange={(herStyle) => change({ herStyle })} />
            ) : (
              <>
                <Choice label="Style" options={hisStyles} value={look.hisStyle} onChange={(hisStyle) => change({ hisStyle })} />
                <Choice label="Beard" options={beards} value={look.beard} onChange={(beard) => change({ beard })} />
              </>
            )}
            <fieldset>
              <legend className="mb-2.5 font-semibold">
                Shade: <span className="font-normal">{look.shade.name}</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {shades.map((shade) => (
                  <label
                    key={shade.id}
                    title={shade.name}
                    className={cn(
                      'relative h-12 w-12 cursor-pointer rounded-full ring-offset-[3px] ring-offset-ice transition-shadow focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[6px] focus-within:outline-night',
                      look.shade.id === shade.id ? 'ring-[3px] ring-night' : 'hover:ring-2 hover:ring-night/50'
                    )}
                    style={{ background: `linear-gradient(160deg, ${shade.root} 15%, ${shade.tip} 75%)` }}
                  >
                    <input
                      type="radio"
                      name="shade"
                      className="sr-only"
                      aria-label={shade.name}
                      checked={look.shade.id === shade.id}
                      onChange={() => change({ shade })}
                    />
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <a
            href="#booking"
            onClick={() => onBook(name, look.shade.id !== 'night' ? 'Hair colour' : isHer ? 'Women’s styling' : 'Men’s grooming')}
            className="btn-tomato mt-9"
          >
            Book this look
          </a>
        </div>
      </div>
    </section>
  );
}

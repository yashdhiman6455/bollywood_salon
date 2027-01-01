import { useRef, type PointerEvent, type ReactNode } from 'react';
import { cn } from '../lib/utils';

/** Turns its content towards the mouse. Children can add depth with translateZ. */
export function Tilt({ children, className, max = 12 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const lean = (x: number, y: number) => {
    ref.current?.style.setProperty('--ry', `${x * max}deg`);
    ref.current?.style.setProperty('--rx', `${-y * max}deg`);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    lean((event.clientX - rect.left) / rect.width - 0.5, (event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div onPointerMove={onPointerMove} onPointerLeave={() => lean(0, 0)}>
      <div ref={ref} className={cn('tilt', className)}>
        {children}
      </div>
    </div>
  );
}

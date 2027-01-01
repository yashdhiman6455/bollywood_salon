import { useEffect, useRef } from 'react';

/** Gold motes drifting through the hero. They move away from the pointer and stop off screen. */
export function GoldDust({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    const pointer = { x: -999, y: -999 };
    const motes = Array.from({ length: window.innerWidth < 768 ? 32 : 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.6 + Math.random() * 1.9,
      speed: 0.008 + Math.random() * 0.022,
      phase: Math.random() * 6.28,
      dx: 0,
      dy: 0
    }));

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#E8C547';
      for (const mote of motes) {
        mote.y -= mote.speed * dt;
        if (mote.y < -0.02) mote.y = 1.02;
        const x = mote.x * width + Math.sin(now / 2600 + mote.phase) * 22;
        const y = mote.y * height;
        const ax = x - pointer.x;
        const ay = y - pointer.y;
        const distance = Math.hypot(ax, ay) || 1;
        const push = Math.max(0, 1 - distance / 150) * 46;
        mote.dx += ((ax / distance) * push - mote.dx) * 0.07;
        mote.dy += ((ay / distance) * push - mote.dy) * 0.07;
        ctx.globalAlpha = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(now / 900 + mote.phase * 3));
        ctx.beginPath();
        ctx.arc(x + mote.dx, y + mote.dy, mote.size, 0, 6.29);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    resize();
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const sight = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    });
    sight.observe(canvas);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      sight.disconnect();
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}

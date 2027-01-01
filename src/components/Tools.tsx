import { useRef } from 'react';
import { useScene } from '../hooks/useScene';
import { playTool } from '../lib/sound';
import type { Tool } from '../three/scenes';

const tools: { id: Tool; name: string }[] = [
  { id: 'clippers', name: 'Clippers' },
  { id: 'scissors', name: 'Scissors' },
  { id: 'razor', name: 'Straight razor' },
  { id: 'dryer', name: 'Dryer' }
];

/** Tap a tool and it runs, with sound. */
export function Tools() {
  const useTool = useRef<(tool: Tool) => void>(() => {});
  const hovered = useRef<Tool | null>(null);
  const { canvasRef, failed } = useScene((scenes, canvas) =>
    scenes.mountTools(canvas, (use) => (useTool.current = use), () => hovered.current)
  );
  if (failed) return null;

  return (
    <section id="tools" className="bg-[radial-gradient(ellipse_80%_60%_at_50%_62%,#14484e,#071c20_80%)] pt-24 text-ice lg:pt-32">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <h2 className="title max-w-[8em]">Go on, touch the tools</h2>
        <p className="max-w-[20rem] text-xl leading-snug">Tap one to hear it work. Turn your sound on.</p>
      </div>
      <div className="relative mt-8 h-[120vw] max-h-[44rem] lg:h-[34rem]">
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
          {tools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onPointerEnter={() => (hovered.current = tool.id)}
              onPointerLeave={() => (hovered.current = null)}
              onFocus={() => (hovered.current = tool.id)}
              onBlur={() => (hovered.current = null)}
              onClick={() => {
                useTool.current(tool.id);
                playTool(tool.id);
              }}
              className="flex flex-col items-center justify-end pb-5 text-center outline-offset-[-8px] lg:pb-12"
            >
              <span className="text-xl font-semibold lg:text-2xl">{tool.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

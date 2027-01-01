import { PCFShadowMap, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import type { Finish } from './finish';

export interface Frame {
  delta: number;
  time: number;
  /** Eased pointer position relative to the canvas centre, -1 to 1. */
  pointer: { x: number; y: number };
  /** Reduced motion: no drift, jump straight to the target state. */
  still: boolean;
}

export interface SceneParts {
  scene: Scene;
  camera: PerspectiveCamera;
  renderer: WebGLRenderer;
}

export interface SceneHandlers {
  frame: (frame: Frame) => void;
  resize?: (aspect: number, width: number, height: number) => void;
  /** Mist, glow and colour grading. Without it the scene is drawn as is. */
  finish?: Finish;
  /** Replaces the single draw into `finish`, e.g. for a split-screen comparison. */
  render?: (finish: Finish) => void;
  /** Called with 0.75, 0.5... when the device cannot keep up. */
  lighten?: (quality: number) => void;
  dispose?: () => void;
}

export interface Stage {
  /** Redraws once. Needed under reduced motion, where no loop runs. */
  refresh: () => void;
  dispose: () => void;
}

/** Renderer, resize, pointer and visibility handling. Null without WebGL. */
export function createStage(
  canvas: HTMLCanvasElement,
  build: (parts: SceneParts) => SceneHandlers
): Stage | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return null;
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 40);
  camera.position.z = 7;
  const handlers = build({ scene, camera, renderer });

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const target = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0 };
  let time = 0;
  let last = 0;
  let request = 0;
  let visible = false;
  let quality = 1;
  let frames = 0;
  let elapsed = 0;
  // The first frames compile shaders and say nothing about the device.
  let warming = 120;

  const draw = (delta: number) => {
    const still = motion.matches;
    const ease = 1 - Math.exp(-delta * 4);
    pointer.x += (target.x - pointer.x) * ease;
    pointer.y += (target.y - pointer.y) * ease;
    if (!still) time += delta;
    handlers.frame({ delta, time, pointer: still ? { x: 0, y: 0 } : pointer, still });
    const { finish } = handlers;
    if (!finish) {
      renderer.render(scene, camera);
      return;
    }
    if (handlers.render) handlers.render(finish);
    else finish.draw(scene);
    finish.develop(time);
  };

  // If a second of frames runs below about 40 fps, draw less.
  const pace = (ms: number) => {
    if (warming-- > 0 || ms > 250 || quality <= 0.4) return;
    frames++;
    elapsed += ms;
    if (elapsed < 1000) return;
    const slow = elapsed / frames > 25;
    frames = elapsed = 0;
    if (!slow) return;
    quality *= 0.75;
    handlers.lighten?.(quality);
    handlers.finish?.lighten(quality);
    resize();
  };

  const loop = (stamp: number) => {
    pace(stamp - last);
    draw(Math.min(0.05, Math.max(0, (stamp - last) / 1000)));
    last = stamp;
    request = requestAnimationFrame(loop);
  };

  const sync = () => {
    cancelAnimationFrame(request);
    if (motion.matches) draw(0);
    else if (visible) {
      last = performance.now();
      request = requestAnimationFrame(loop);
    }
  };

  const resize = () => {
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5) * quality);
    renderer.setSize(width, height, false);
    handlers.finish?.resize();
    camera.aspect = width / height;
    handlers.resize?.(camera.aspect, width, height);
    camera.updateProjectionMatrix();
    draw(0);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !visible) return;
    const rect = canvas.getBoundingClientRect();
    target.x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    target.y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
  };

  // Without the loop, scroll-driven scenes still need to follow the page.
  const onScroll = () => {
    if (motion.matches && visible) draw(0);
  };

  const sizes = new ResizeObserver(resize);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  sizes.observe(canvas);
  view.observe(canvas);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  motion.addEventListener('change', sync);

  return {
    refresh: () => {
      if (motion.matches) draw(0);
    },
    dispose: () => {
      cancelAnimationFrame(request);
      sizes.disconnect();
      view.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      motion.removeEventListener('change', sync);
      handlers.dispose?.();
      handlers.finish?.dispose();
      renderer.dispose();
    }
  };
}

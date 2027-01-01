import { useEffect, useRef, useState } from 'react';
import type { Stage } from '../three/stage';

type Scenes = typeof import('../three/scenes');

/** Downloads Three.js and starts a scene shortly before its canvas is seen. */
export function useScene(mount: (scenes: Scenes, canvas: HTMLCanvasElement) => Stage | null) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<Stage | null>(null);
  const mountRef = useRef(mount);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import('../three/scenes')
          .then((scenes) => scenes.prepare().then(() => scenes))
          .then((scenes) => {
            if (cancelled) return;
            stageRef.current = mountRef.current(scenes, canvas);
            setReady(stageRef.current !== null);
            setFailed(stageRef.current === null);
          })
          .catch(() => setFailed(true));
      },
      { rootMargin: '500px' }
    );
    observer.observe(canvas);
    return () => {
      cancelled = true;
      observer.disconnect();
      stageRef.current?.dispose();
      stageRef.current = null;
    };
  }, []);

  return { canvasRef, stageRef, ready, failed };
}

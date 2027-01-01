import {
  CapsuleGeometry,
  DirectionalLight,
  DoubleSide,
  Fog,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Points,
  BufferGeometry,
  Float32BufferAttribute,
  PointsMaterial,
  SRGBColorSpace,
  TextureLoader
} from 'three';
import { createStage, type SceneParts } from './stage';
import { createFinish } from './finish';
import { createWetFloor } from './wetfloor';
import {
  createClippers,
  createDryer,
  createRazor,
  createScissors,
  disposeTree,
  lightStudio,
  shade,
  steelMaterial
} from './props';

const { smoothstep, clamp, lerp } = MathUtils;
export const isSmall = () => window.innerWidth < 768;

export { mountStory } from './story';

export function addSun({ scene }: SceneParts) {
  const sun = new DirectionalLight('#fff6ec', 1.9);
  sun.position.set(2, 3.4, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(isSmall() ? 1024 : 2048);
  sun.shadow.normalBias = 0.025;
  sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 3, bottom: -3, near: 0.5, far: 12 });
  const back = new DirectionalLight('#bfe4ee', 1.4);
  back.position.set(-3, 1, -1.5);
  scene.add(sun, back);
}

/** Photos hang in space; scrolling moves the viewer past them. */
export function mountFlight(canvas: HTMLCanvasElement, urls: string[], progress: () => number, air: string) {
  return createStage(canvas, ({ scene, camera }) => {
    scene.fog = new Fog(air, 7, 17);
    camera.fov = 48;
    const gap = 2.7;
    const geometry = new PlaneGeometry(1.8, 2.4, 32, 1);
    const points = geometry.getAttribute('position');
    for (let i = 0; i < points.count; i++) {
      const across = points.getX(i);
      points.setZ(i, across * across * 0.22);
    }
    const loader = new TextureLoader();
    const photos = urls.map((url, i) => {
      const material = new MeshBasicMaterial({ side: DoubleSide, transparent: true, opacity: 0 });
      loader.load(url, (texture) => {
        texture.colorSpace = SRGBColorSpace;
        texture.anisotropy = 4;
        material.map = texture;
        material.needsUpdate = true;
      });
      const mesh = new Mesh(geometry, material);
      scene.add(mesh);
      const side = i % 2 ? 1 : -1;
      return { mesh, material, side, lift: Math.sin(i * 2.4) * 0.75, tilt: Math.sin(i * 1.7) * 0.2 };
    });
    let at = progress();
    let spread = 2;
    return {
      resize: (aspect) => {
        spread = clamp(aspect * 1.45, 0.75, 2.5);
      },
      frame: ({ delta, time, pointer, still }) => {
        at = still ? progress() : lerp(at, progress(), 1 - Math.exp(-delta * 6));
        // Ends with the last photo just in front of the viewer.
        const travelled = lerp(-3, (photos.length - 1) * gap + 3.5, at);
        photos.forEach(({ mesh, material, side, lift, tilt }, i) => {
          const z = travelled - i * gap;
          const bob = still ? 0 : Math.sin(time * 0.5 + i) * 0.06;
          mesh.position.set(side * (spread + Math.max(0, z) * 0.12), lift + bob, z);
          mesh.rotation.set(tilt * 0.4, -side * 0.42, tilt * (0.5 + z * 0.06));
          // Fades once it is beside the viewer rather than in front.
          material.opacity = material.map ? 1 - smoothstep(z, 4.6, 6) : 0;
          mesh.visible = z > -12 && material.opacity > 0;
        });
        camera.position.x = pointer.x * 0.35;
        camera.position.y = -pointer.y * 0.2;
        camera.rotation.z = pointer.x * -0.015;
      },
      dispose: () => {
        geometry.dispose();
        photos.forEach(({ material }) => {
          material.map?.dispose();
          material.dispose();
        });
      }
    };
  });
}

export const TOOLS = ['clippers', 'scissors', 'razor', 'dryer'] as const;
export type Tool = (typeof TOOLS)[number];

const MIST = 260;

/** Four salon tools on display. Call `use` to set one off. */
export function mountTools(canvas: HTMLCanvasElement, onReady: (use: (tool: Tool) => void) => void, hovered: () => Tool | null) {
  return createStage(canvas, (parts) => {
    const { scene, camera, renderer } = parts;
    const finish = createFinish(renderer, camera);
    finish.air.set('#4fa3a6');
    finish.back.set('#0e3a40');
    finish.density.value = 0.1;
    finish.edge.set(0.0001, 0.55);
    const releaseStudio = lightStudio(scene, renderer);
    addSun(parts);
    // A wet floor with a strip light along the back of it.
    const wet = createWetFloor();
    const strip = new Mesh(new CapsuleGeometry(0.022, 1, 8, 16), new MeshBasicMaterial());
    strip.material.color.set('#ff7a4d').multiplyScalar(3.2);
    strip.rotation.z = Math.PI / 2;
    scene.add(wet.floor, strip);
    const steel = steelMaterial();
    const scissors = createScissors(steel);
    scissors.group.position.x = 0.05;
    const clippers = createClippers(steel);
    clippers.group.scale.setScalar(1.35);
    const razor = createRazor(steel);
    razor.group.position.y = 0.1;
    const dryer = createDryer(steel);
    dryer.group.position.y = 0.25;
    const models = [clippers.group, scissors.group, razor.group, dryer.group];
    models.forEach(shade);
    const poses = [
      [0.15, -0.5, 0.28],
      [0.3, -0.35, -0.95],
      [0.15, -0.35, -0.45],
      [0.15, 0.45, 0.08]
    ];
    const holders = models.map((model, i) => {
      const holder = new Group();
      const pose = new Group();
      pose.rotation.set(poses[i][0], poses[i][1], poses[i][2]);
      pose.add(model);
      holder.add(pose);
      scene.add(holder);
      return holder;
    });
    const since = [99, 99, 99, 99];
    const lift = [0, 0, 0, 0];

    // The dryer's warm air.
    const places = new Float32Array(MIST * 3).fill(99);
    const speeds = new Float32Array(MIST * 3);
    const ages = new Float32Array(MIST).fill(9);
    const mist = new BufferGeometry();
    mist.setAttribute('position', new Float32BufferAttribute(places, 3));
    const droplets = new PointsMaterial({ color: '#dcebe8', size: 0.045, transparent: true, opacity: 0.85 });
    const cloud = new Points(mist, droplets);
    cloud.frustumCulled = false;
    scene.add(cloud);
    const live = mist.getAttribute('position');
    let next = 0;
    const emit = (holder: Group, x: number, y: number, count: number, speed: number, cone: number) => {
      const size = holder.scale.x;
      for (let i = 0; i < count; i++) {
        live.setXYZ(next, holder.position.x + x * size, holder.position.y + y * size, holder.position.z + 0.3 * size);
        speeds.set(
          [-speed * (0.5 + Math.random()) * size, (Math.random() - 0.5) * cone * size, (Math.random() - 0.3) * cone * size],
          next * 3
        );
        ages[next] = 0;
        next = (next + 1) % MIST;
      }
    };

    onReady((tool) => {
      since[TOOLS.indexOf(tool)] = 0;
    });

    return {
      finish,
      resize: (aspect) => {
        const half = Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        const row = aspect > 1;
        wet.floor.position.y = row ? -1.3 : -half * 0.86;
        strip.position.set(0, wet.floor.position.y + 0.1, -2.4);
        strip.scale.y = half * aspect * 2.9;
        holders.forEach((holder, i) => {
          if (row) holder.position.set(half * aspect * (-0.75 + i * 0.5), 0.3, 0);
          else holder.position.set(half * aspect * (i % 2 ? 0.5 : -0.5), half * (i < 2 ? 0.58 : -0.42), 0);
          holder.scale.setScalar(row ? Math.min(1, half * aspect * 0.29) : Math.min(0.55, half * aspect * 0.35));
        });
      },
      frame: ({ delta, time, pointer, still }) => {
        const over = hovered();
        holders.forEach((holder, i) => {
          since[i] += delta;
          lift[i] = lerp(lift[i], over === TOOLS[i] ? 1 : 0, 1 - Math.exp(-delta * 8));
          const model = models[i];
          model.position.z = lift[i] * 0.5;
          holder.rotation.y = pointer.x * 0.3 + lift[i] * 0.35 + (still ? 0 : Math.sin(time * 0.5 + i * 1.6) * 0.12);
          holder.rotation.x = pointer.y * 0.15;
        });

        wet.update(time);
        const buzzing = since[0] < 1.2 && !still;
        clippers.power(since[0] < 1.2 ? 1 : 0);
        clippers.blade.position.x = buzzing ? Math.sin(time * 95) * 0.014 : 0;
        clippers.group.rotation.z = buzzing ? Math.sin(time * 80) * 0.008 : 0;

        scissors.open(since[1] < 0.75 ? Math.abs(Math.cos((since[1] / 0.25) * Math.PI)) : 0.75);

        // The blade swings shut into its handle and flicks open again.
        const flick = since[2] < 0.9 ? Math.sin((since[2] / 0.9) * Math.PI) : 0;
        razor.edge.rotation.z = flick * 2.5;

        const blowing = since[3] < 1.4 && !still;
        dryer.heat(since[3] < 1.4 ? 1 : 0.25 * Math.exp(1.4 - since[3]));
        dryer.group.rotation.z = blowing ? Math.sin(time * 70) * 0.012 : 0;
        if (blowing) emit(holders[3], -1.0, 0.25, 3, 3.2, 0.5);

        for (let i = 0; i < MIST; i++) {
          ages[i] += delta;
          if (ages[i] > 1.1) {
            live.setXYZ(i, 0, 99, 0);
            continue;
          }
          const drag = Math.exp(-ages[i] * 2.4);
          live.setXYZ(
            i,
            live.getX(i) + speeds[i * 3] * drag * delta,
            live.getY(i) + (speeds[i * 3 + 1] * drag - ages[i] * 0.3) * delta,
            live.getZ(i) + speeds[i * 3 + 2] * drag * delta
          );
        }
        live.needsUpdate = true;
      },
      dispose: () => {
        scene.traverse((node) => node instanceof Points && node.geometry.dispose());
        droplets.dispose();
        holders.forEach(disposeTree);
        wet.dispose();
        strip.geometry.dispose();
        strip.material.dispose();
        releaseStudio();
      }
    };
  });
}

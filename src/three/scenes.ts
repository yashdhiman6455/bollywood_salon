import {
  Color,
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
import { createStage, type Frame, type SceneParts } from './stage';
import { createDust, createOffcuts } from './dust';
import { BEARDS, blendCut, createHead, CUTS, type Cut, type Head } from './head';
import {
  createClippers,
  createDryer,
  createGarland,
  createRazor,
  createScissors,
  disposeTree,
  lightStudio,
  steelMaterial
} from './props';

const { smoothstep, clamp, lerp } = MathUtils;
const isSmall = () => window.innerWidth < 768;
const strandCount = () => (isSmall() ? 7000 : 16000);

function addSun({ scene }: SceneParts) {
  const sun = new DirectionalLight('#fff6ec', 1.9);
  sun.position.set(2, 3.4, 3.2);
  const back = new DirectionalLight('#bfe4ee', 1.4);
  back.position.set(-3, 1, -1.5);
  scene.add(sun, back);
}

function seatHead(parts: SceneParts, strands: number) {
  const releaseStudio = lightStudio(parts.scene, parts.renderer);
  addSun(parts);
  const steel = steelMaterial();
  const head = createHead(strands, steel);
  const rig = new Group();
  rig.add(head.group);
  parts.scene.add(rig);
  return {
    rig,
    steel,
    head,
    lighten: head.thin,
    dispose: () => {
      head.dispose();
      disposeTree(rig);
      releaseStudio();
    }
  };
}

function animate(head: Head, { time, pointer, still }: Frame) {
  head.uniforms.uTime.value = time;
  head.uniforms.uWind.value = still ? 0 : 1;
  head.uniforms.uPointer.value.set(pointer.x, pointer.y);
}

const STORY = {
  before: CUTS.overgrown,
  cut: { ...CUTS.quiff, beard: CUTS.overgrown.beard },
  beard: { ...CUTS.quiff, beard: 0.1 },
  colour: { ...CUTS.quiff, beard: 0.1, gloss: 0.9 },
  groom: { ...CUTS.slick, beard: 0.1 }
};

/**
 * Hero and services. `position` is 0 at the hero and 1 to 4 at each service:
 * haircut, beard, colour, groom. Dust gathers into the head once `start` is true.
 */
export function mountStory(canvas: HTMLCanvasElement, position: () => number, start: () => boolean) {
  return createStage(canvas, (parts) => {
    const { camera } = parts;
    const seat = seatHead(parts, strandCount());
    const { head, rig } = seat;
    const dust = createDust(isSmall() ? 7000 : 16000, head.surface);
    const clippers = createClippers(seat.steel);
    const razor = createRazor(seat.steel);
    const garland = createGarland();
    const offcuts = createOffcuts(isSmall() ? 0.5 : 1);
    rig.add(dust.points, clippers.group, razor.group, garland.group, offcuts.points);
    const natural = [new Color('#150d0a'), new Color('#3a2116')];
    const dyed = [new Color('#2b1209'), new Color('#b4561d')];
    const capes = ['#0b3b41', '#071c20', '#f0623a', '#0b3b41', '#a89a82'].map((value) => new Color(value));
    const root = new Color();
    const tip = new Color();
    let formed = 0;
    let wide = true;
    let half = 3;
    let x = position();

    return {
      resize: (aspect) => {
        wide = aspect > 1;
        half = Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z * aspect;
        rig.scale.setScalar(wide ? 1 : 0.72);
      },
      frame: (frame) => {
        const { delta, time, pointer, still } = frame;
        x = still ? position() : lerp(x, position(), 1 - Math.exp(-delta * 7));
        // Anyone arriving mid-page skips the opening.
        if (still || x > 0.5) formed = 1;
        else if (start()) formed = Math.min(1, formed + delta / 3.2);
        dust.uniforms.uTime.value = time;
        dust.uniforms.uForm.value = clamp(formed / 0.7, 0, 1);
        dust.uniforms.uFade.value = smoothstep(formed, 0.72, 0.95);
        dust.points.visible = x < 0.9;
        head.group.visible = formed > 0.6;
        head.group.scale.setScalar(lerp(0.96, 1, smoothstep(formed, 0.6, 0.8)));
        head.uniforms.uGrow.value = smoothstep(formed, 0.66, 1);
        const shades = smoothstep(formed, 0.82, 1);
        head.aviators.position.set(0, (1 - shades) * 1.1, (1 - shades) * 0.7);
        head.aviators.visible = shades > 0;
        animate(head, frame);

        const trim = smoothstep(x, 0.62, 1.0);
        const shave = smoothstep(x, 1.55, 1.95);
        const dye = smoothstep(x, 2.5, 2.95);
        const groom = smoothstep(x, 3.45, 3.85);
        let cut = blendCut(STORY.before, STORY.cut, trim);
        cut = blendCut(cut, STORY.beard, shave);
        cut = blendCut(cut, STORY.colour, dye);
        cut = blendCut(cut, STORY.groom, groom);
        head.setCut(cut);
        root.copy(natural[0]).lerp(dyed[0], dye).lerp(natural[0], groom);
        tip.copy(natural[1]).lerp(dyed[1], dye).lerp(natural[1], groom);
        head.setShade(root, tip);
        const chapter = clamp(x, 0, 3.999);
        const from = Math.floor(chapter);
        head.cape.copy(capes[from]).lerp(capes[from + 1], smoothstep(chapter - from, 0.42, 0.62));

        // Clippers run up the side of the head; the razor follows the jaw.
        const clip = clamp((x - 0.5) / 0.55, 0, 1);
        clippers.group.visible = x > 0.36 && x < 1.5;
        const away = 1 - smoothstep(x, 0.36, 0.58) + smoothstep(x, 1.15, 1.45);
        clippers.group.position.set(1.12 - 0.12 * Math.sin(clip * Math.PI) + away * 2.6, -0.75 + clip * 0.75, 0.5);
        clippers.group.rotation.set(-0.1, -0.5, 0.42);
        clippers.blade.position.x = still ? 0 : Math.sin(time * 90) * 0.012;

        const scrape = clamp((x - 1.5) / 0.5, 0, 1);
        razor.group.visible = x > 1.36 && x < 2.5;
        const off = 1 - smoothstep(x, 1.36, 1.56) + smoothstep(x, 2.15, 2.45);
        razor.group.position.set(0.98 - scrape * 0.1 + off * 2.6, -0.62 - scrape * 0.28, 0.72);
        razor.group.rotation.set(0.1, -0.45, 1.0 - scrape * 0.25);

        offcuts.update(clamp((x - 0.62) / 0.75, 0, 1), root);
        garland.update(clamp((x - 3.4) / 0.5, 0, 1));

        const aside = smoothstep(x, 0.2, 0.7);
        rig.position.set(wide ? aside * Math.min(1.35, half * 0.42) : 0, wide ? -0.12 : lerp(0.42, 0.62, aside), 0);
        // He turns to show whichever part is being worked on.
        const turn =
          -0.3 * aside - 0.3 * smoothstep(x, 0.4, 0.8) + 0.25 * smoothstep(x, 1.3, 1.7) + 0.3 * smoothstep(x, 2.2, 2.7) + 0.05 * smoothstep(x, 3.2, 3.8);
        rig.rotation.y = turn + pointer.x * 0.35 + (still ? 0 : Math.sin(time * 0.4) * 0.05);
        rig.rotation.x = pointer.y * 0.1;
        camera.position.x = pointer.x * 0.1;
        camera.lookAt(0, 0, 0);
      },
      lighten: seat.lighten,
      dispose: () => {
        dust.dispose();
        offcuts.dispose();
        seat.dispose();
      }
    };
  });
}

export interface Look {
  style: 'quiff' | 'crop' | 'buzz' | 'slick' | 'curls';
  beard: keyof typeof BEARDS;
  shade: { id: string; name: string; root: string; tip: string };
}

/** The look builder. `split` is the before/after line, 0 to 1 across. */
export function mountLook(canvas: HTMLCanvasElement, look: () => Look, split: () => number) {
  return createStage(canvas, (parts) => {
    const { scene, camera, renderer } = parts;
    const seat = seatHead(parts, strandCount());
    const { head, rig } = seat;
    head.cape.set('#f0623a');
    const before = [new Color('#1b120e'), new Color('#3d2a1f')];
    let now: Cut = { ...CUTS.quiff };
    const root = new Color();
    const tip = new Color();
    const size = { width: 1, height: 1 };
    let first = true;

    return {
      resize: (aspect, width, height) => {
        size.width = width;
        size.height = height;
        rig.scale.setScalar(Math.min(1, 0.5 + aspect * 0.65));
        rig.position.y = -0.28;
      },
      frame: (frame) => {
        const { style, beard, shade } = look();
        const ease = first || frame.still ? 1 : 1 - Math.exp(-frame.delta * 5);
        first = false;
        now = blendCut(now, { ...CUTS[style], beard: BEARDS[beard] }, ease);
        root.lerp(new Color(shade.root), ease);
        tip.lerp(new Color(shade.tip), ease);
        animate(head, frame);
        rig.rotation.y = frame.pointer.x * 0.55 + (frame.still ? 0 : Math.sin(frame.time * 0.5) * 0.12);
        rig.rotation.x = frame.pointer.y * 0.12;
      },
      render: () => {
        const { width, height } = size;
        const line = Math.round(width * split());
        renderer.setScissorTest(true);
        // Left of the line: the same man on the way in.
        head.setCut(CUTS.overgrown);
        head.setShade(before[0], before[1]);
        renderer.setScissor(0, 0, line, height);
        if (line > 0) renderer.render(scene, camera);
        head.setCut(now);
        head.setShade(root, tip);
        renderer.setScissor(line, 0, width - line, height);
        if (line < width) renderer.render(scene, camera);
        renderer.setScissorTest(false);
      },
      lighten: seat.lighten,
      dispose: seat.dispose
    };
  });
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
    const releaseStudio = lightStudio(scene, renderer);
    addSun(parts);
    const steel = steelMaterial();
    const scissors = createScissors(steel);
    scissors.group.position.x = 0.05;
    const clippers = createClippers(steel);
    clippers.group.scale.setScalar(1.35);
    const razor = createRazor(steel);
    razor.group.position.y = 0.1;
    const dryer = createDryer(steel);
    dryer.position.y = 0.25;
    const models = [clippers.group, scissors.group, razor.group, dryer];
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
      resize: (aspect) => {
        const half = Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        const row = aspect > 1;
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

        const buzzing = since[0] < 1.2 && !still;
        clippers.blade.position.x = buzzing ? Math.sin(time * 95) * 0.014 : 0;
        clippers.group.rotation.z = buzzing ? Math.sin(time * 80) * 0.008 : 0;

        scissors.open(since[1] < 0.75 ? Math.abs(Math.cos((since[1] / 0.25) * Math.PI)) : 0.75);

        // The blade swings shut into its handle and flicks open again.
        const flick = since[2] < 0.9 ? Math.sin((since[2] / 0.9) * Math.PI) : 0;
        razor.edge.rotation.z = flick * 2.5;

        const blowing = since[3] < 1.4 && !still;
        dryer.rotation.z = blowing ? Math.sin(time * 70) * 0.012 : 0;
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
        releaseStudio();
      }
    };
  });
}

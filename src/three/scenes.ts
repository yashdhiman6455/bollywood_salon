import {
  CapsuleGeometry,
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
import { createFinish, type Finish } from './finish';
import { createWetFloor } from './wetfloor';
import { createDust, createOffcuts } from './dust';
import { BEARDS, blendCut, createHead, prepareHeads, CUTS, type Cut, type Head } from './head';
import { LONG_CUTS, type LongCut } from './longhair';
import {
  createBridal,
  createClippers,
  createDryer,
  createGarland,
  createRazor,
  createScissors,
  disposeTree,
  lightStudio,
  shade,
  steelMaterial
} from './props';

const { smoothstep, clamp, lerp } = MathUtils;
const isSmall = () => window.innerWidth < 768;
const strandCount = () => (isSmall() ? 5500 : 11000);

/** Call before mounting a scene with people in it. */
export const prepare = () => prepareHeads(strandCount());

function addSun({ scene }: SceneParts) {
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

/** A woman and a man under the same lights, each on their own stand. */
function seatPair(parts: SceneParts) {
  const releaseStudio = lightStudio(parts.scene, parts.renderer);
  addSun(parts);
  const steel = steelMaterial();
  const her = { head: createHead('woman', strandCount(), steel), rig: new Group() };
  const him = { head: createHead('man', strandCount(), steel), rig: new Group() };
  for (const { head, rig } of [her, him]) {
    rig.add(head.group);
    parts.scene.add(rig);
  }
  return {
    steel,
    her,
    him,
    lighten: (quality: number) => {
      her.head.thin(quality);
      him.head.thin(quality);
    },
    dispose: () => {
      for (const { head, rig } of [her, him]) {
        head.dispose();
        disposeTree(rig);
      }
      releaseStudio();
    }
  };
}

/** Tells the mist where a head is, so it throws a shadow through the light. */
function blockLight(finish: Finish, slot: number, rig: Group) {
  const size = rig.visible ? rig.scale.x : 0;
  finish.bodies[slot].set(rig.position.x, rig.position.y + 0.2 * size, rig.position.z, 0.85 * size);
}

/** Mist and page colour behind each chapter. */
const AIRS = ['#6fc3c0', '#fff3ee', '#ffffff', '#eef8ff', '#8fd6a0'].map((value) => new Color(value));
const BACKS = ['#0b3b41', '#e7c8c1', '#dfe9e7', '#9cc6de', '#1f4f30'].map((value) => new Color(value));
const MIST_DEPTH = [0.085, 0.03, 0.025, 0.03, 0.07];

function animate(head: Pick<Head, 'uniforms'>, { time, pointer, still }: Frame, wind = 1) {
  head.uniforms.uTime.value = time;
  head.uniforms.uWind.value = still ? 0 : wind;
  head.uniforms.uPointer.value.set(pointer.x, pointer.y);
}

/** One look per chapter: hero, her styling, his grooming, colour, wedding. */
const HER_LOOKS: LongCut[] = [
  LONG_CUTS.waves,
  LONG_CUTS.lob,
  LONG_CUTS.lob,
  { ...LONG_CUTS.lob, hem: -1.3, wave: 0.7, volume: 0.9, layer: 0.25 },
  LONG_CUTS.bun
];
const HIS_LOOKS: Cut[] = [
  CUTS.grown,
  CUTS.grown,
  { ...CUTS.quiff, beard: 0.1 },
  { ...CUTS.quiff, beard: 0.1, gloss: 0.9 },
  { ...CUTS.slick, beard: 0.1 }
];

/** Where a figure stands in each chapter: x, y, size and turn. */
type Mark = [x: number, y: number, size: number, turn: number];

function marks(wide: boolean, half: number): { her: Mark[]; him: Mark[] } {
  if (!wide) {
    const x = Math.min(0.62, half * 0.43);
    const size = Math.min(0.66, half * 0.52);
    return {
      her: [[-x, 0.34, size, 0.24], [0, 0.6, 0.64, -0.25], [0, 5, 0.64, -0.25], [-x, 0.5, size, 0.24], [-x, 0.5, size, 0.24]],
      him: [[x, 0.44, size, -0.24], [half + 1.6, 0.6, size, -0.4], [0, 0.58, 0.64, -0.35], [x, 0.58, size, -0.24], [x, 0.58, size, -0.24]]
    };
  }
  const aside = Math.min(1.45, half * 0.44);
  const pair = Math.min(0.8, half * 0.25);
  const apart = pair * 0.86;
  return {
    her: [[-pair * 0.9, -0.2, pair * 1.04, 0.26], [aside, -0.05, 1, -0.4], [aside, 5, 1, -0.4], [aside - apart, -0.2, pair, 0.2], [aside - apart, -0.25, pair, 0.22]],
    him: [[pair * 1.15, -0.08, pair * 1.06, -0.26], [half + 2.4, -0.1, 0.9, -0.6], [aside, -0.12, 1, -0.5], [aside + apart, -0.08, pair * 1.02, -0.28], [aside + apart, -0.12, pair * 1.02, -0.28]]
  };
}

/**
 * Hero and services. `position` is 0 at the hero and 1 to 4 at each service.
 * Dust gathers into the two heads once `start` is true.
 */
export function mountStory(canvas: HTMLCanvasElement, position: () => number, start: () => boolean) {
  return createStage(canvas, (parts) => {
    const { camera, renderer } = parts;
    const finish = createFinish(renderer, camera);
    const pair = seatPair(parts);
    const { her, him, steel } = pair;
    const grains = isSmall() ? 4500 : 9000;
    const dusts = [createDust(grains, her.head.surface), createDust(grains, him.head.surface)];
    const snip = isSmall() ? 0.4 : 0.7;
    const herOffcuts = createOffcuts(snip);
    const hisOffcuts = createOffcuts(snip);
    herOffcuts.points.position.y = -1.25;
    const scissors = createScissors(steel);
    const bridal = createBridal();
    const clippers = createClippers(steel);
    const razor = createRazor(steel);
    const garland = createGarland();
    her.rig.add(dusts[0].points, scissors.group, bridal.group, herOffcuts.points);
    him.rig.add(dusts[1].points, clippers.group, razor.group, garland.group, hisOffcuts.points);

    for (const part of [scissors, clippers, razor, garland, bridal]) shade(part.group);

    const dark = [new Color('#150d0a'), new Color('#3a2116')];
    const herDye = [new Color('#3a1c0e'), new Color('#d58f4c')];
    const hisDye = [new Color('#2b1209'), new Color('#9c4a1c')];
    const capes = ['#0b3b41', '#7c2f3d', '#0b3b41', '#234b66', '#b39f80'].map((value) => new Color(value));
    const herRoot = new Color();
    const herTip = new Color();
    const hisRoot = new Color();
    const hisTip = new Color();
    let formed = 0;
    let places = marks(true, 3);
    let x = position();

    const put = ({ rig }: { rig: Group }, steps: Mark[], from: number, t: number) => {
      const [x0, y0, s0, r0] = steps[from];
      const [x1, y1, s1, r1] = steps[from + 1];
      rig.position.set(lerp(x0, x1, t), lerp(y0, y1, t), 0);
      rig.scale.setScalar(lerp(s0, s1, t));
      rig.rotation.y = lerp(r0, r1, t);
      // Nothing off screen is drawn.
      rig.visible = Math.abs(rig.position.y) < 4.2;
    };

    return {
      finish,
      resize: (aspect) => {
        const half = Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z * aspect;
        places = marks(aspect > 1, half);
      },
      frame: (frame) => {
        const { delta, time, pointer, still } = frame;
        x = still ? position() : lerp(x, position(), 1 - Math.exp(-delta * 7));
        // Anyone arriving mid-page skips the opening.
        if (still || x > 0.5) formed = 1;
        else if (start()) formed = Math.min(1, formed + delta / 3);
        const grow = smoothstep(formed, 0.64, 1);
        const shades = smoothstep(formed, 0.8, 1);
        for (const { uniforms, points } of dusts) {
          uniforms.uTime.value = time;
          uniforms.uForm.value = clamp(formed / 0.7, 0, 1);
          uniforms.uFade.value = smoothstep(formed, 0.72, 0.95);
          points.visible = x < 0.9;
        }
        for (const { head } of [her, him]) {
          head.group.visible = formed > 0.58;
          head.group.scale.setScalar(lerp(0.96, 1, smoothstep(formed, 0.58, 0.8)));
          head.uniforms.uGrow.value = grow;
          head.glasses.position.set(0, (1 - shades) * 1.1, (1 - shades) * 0.7);
          head.glasses.visible = shades > 0;
        }

        const chapter = clamp(x, 0, 3.999);
        const from = Math.floor(chapter);
        const within = chapter - from;
        const move = smoothstep(within, 0.25, 0.8);
        put(her, places.her, from, move);
        put(him, places.him, from, move);

        // Hair changes while its owner is in view, not on the way in.
        const style = smoothstep(within, from === 0 ? 0.62 : 0.5, 0.98);
        const hisStyle = smoothstep(within, from === 1 ? 0.7 : 0.5, 1);
        her.head.setCut(blendCut(HER_LOOKS[from], HER_LOOKS[from + 1], style));
        him.head.setCut(blendCut(HIS_LOOKS[from], HIS_LOOKS[from + 1], hisStyle));
        const dye = smoothstep(x, 2.55, 3) * (1 - smoothstep(x, 3.45, 3.85));
        her.head.setShade(herRoot.copy(dark[0]).lerp(herDye[0], dye), herTip.copy(dark[1]).lerp(herDye[1], dye));
        him.head.setShade(hisRoot.copy(dark[0]).lerp(hisDye[0], dye), hisTip.copy(dark[1]).lerp(hisDye[1], dye));
        for (const { head } of [her, him]) head.cape.copy(capes[from]).lerp(capes[from + 1], smoothstep(within, 0.42, 0.62));
        const turn = smoothstep(within, 0.42, 0.62);
        finish.air.copy(AIRS[from]).lerp(AIRS[from + 1], turn);
        finish.back.copy(BACKS[from]).lerp(BACKS[from + 1], turn);
        finish.density.value = lerp(MIST_DEPTH[from], MIST_DEPTH[from + 1], turn);
        blockLight(finish, 0, her.rig);
        blockLight(finish, 1, him.rig);
        animate(her.head, frame, 1 + 2.5 * dye);
        animate(him.head, frame);

        // Scissors work along her ends.
        const snipAt = clamp((x - 0.62) / 0.5, 0, 1);
        scissors.group.visible = x > 0.4 && x < 1.5;
        const gone = 1 - smoothstep(x, 0.4, 0.66) + smoothstep(x, 1.15, 1.45);
        scissors.group.position.set(1.02 - 0.3 * snipAt + gone * 2.6, -1.05, 0.85);
        scissors.group.rotation.set(0.1, -0.3, 1.45);
        scissors.group.scale.setScalar(0.62);
        scissors.open(still || snipAt >= 1 ? 0.5 : Math.abs(Math.sin(time * 7)));
        herOffcuts.update(clamp((x - 0.66) / 0.7, 0, 1), herRoot);

        // Clippers run up the side of his head; the razor follows the jaw.
        const clip = clamp((x - 1.6) / 0.4, 0, 1);
        clippers.group.visible = x > 1.45 && x < 2.3;
        const away = 1 - smoothstep(x, 1.5, 1.68) + smoothstep(x, 1.98, 2.25);
        clippers.group.position.set(1.12 - 0.12 * Math.sin(clip * Math.PI) + away * 2.6, -0.75 + clip * 0.75, 0.5);
        clippers.group.rotation.set(-0.1, -0.5, 0.42);
        clippers.blade.position.x = still ? 0 : Math.sin(time * 90) * 0.012;
        clippers.power(1);
        const scrape = clamp((x - 2.02) / 0.35, 0, 1);
        razor.group.visible = x > 1.95 && x < 2.6;
        const off = 1 - smoothstep(x, 1.97, 2.12) + smoothstep(x, 2.34, 2.56);
        razor.group.position.set(0.98 - scrape * 0.1 + off * 2.6, -0.62 - scrape * 0.28, 0.72);
        razor.group.rotation.set(0.1, -0.45, 1.0 - scrape * 0.25);
        hisOffcuts.update(clamp((x - 1.66) / 0.7, 0, 1), hisRoot);

        const wed = clamp((x - 3.4) / 0.5, 0, 1);
        garland.update(wed);
        bridal.update(wed);

        const sway = still ? 0 : Math.sin(time * 0.4) * 0.05;
        her.rig.rotation.y += pointer.x * 0.3 + sway;
        him.rig.rotation.y += pointer.x * 0.3 - sway;
        her.rig.rotation.x = him.rig.rotation.x = pointer.y * 0.1;
        camera.position.x = pointer.x * 0.1;
        camera.lookAt(0, 0, 0);
      },
      lighten: pair.lighten,
      dispose: () => {
        dusts.forEach((dust) => dust.dispose());
        herOffcuts.dispose();
        hisOffcuts.dispose();
        pair.dispose();
      }
    };
  });
}

export interface Look {
  who: 'her' | 'him';
  herStyle: 'waves' | 'lob' | 'bob' | 'curls' | 'bun';
  hisStyle: 'quiff' | 'crop' | 'buzz' | 'slick' | 'curls';
  beard: keyof typeof BEARDS;
  shade: { id: string; name: string; root: string; tip: string };
}

/** The look builder. `split` is the before/after line, 0 to 1 across. */
export function mountLook(canvas: HTMLCanvasElement, look: () => Look, split: () => number) {
  return createStage(canvas, (parts) => {
    const { scene, camera, renderer } = parts;
    const finish = createFinish(renderer, camera);
    finish.air.set('#ffffff');
    finish.back.set('#dfe9e7');
    finish.density.value = 0.02;
    finish.edge.set(0.25, 0.25);
    const pair = seatPair(parts);
    const { her, him } = pair;
    her.head.cape.set('#7c2f3d');
    him.head.cape.set('#0b3b41');
    const before = [new Color('#1b120e'), new Color('#3d2a1f')];
    let herNow: LongCut = { ...LONG_CUTS.waves };
    let hisNow: Cut = { ...CUTS.quiff };
    let turn = 1;
    const root = new Color();
    const tip = new Color();
    let first = true;

    return {
      finish,
      resize: (aspect) => {
        const scale = Math.min(1, 0.5 + aspect * 0.65);
        her.rig.scale.setScalar(scale * 0.96);
        him.rig.scale.setScalar(scale);
        her.rig.position.y = -0.08;
        him.rig.position.y = -0.28;
      },
      frame: (frame) => {
        const { who, herStyle, hisStyle, beard, shade } = look();
        const ease = first || frame.still ? 1 : 1 - Math.exp(-frame.delta * 5);
        herNow = blendCut<LongCut>(herNow, LONG_CUTS[herStyle], ease);
        hisNow = blendCut<Cut>(hisNow, { ...CUTS[hisStyle], beard: BEARDS[beard] }, ease);
        root.lerp(new Color(shade.root), ease);
        tip.lerp(new Color(shade.tip), ease);
        first = false;
        const shown = who === 'her' ? her : him;
        // Whoever is chosen swivels round to face you.
        if (!shown.rig.visible || her.rig.visible === him.rig.visible) turn = frame.still ? 0 : 1;
        her.rig.visible = who === 'her';
        him.rig.visible = who === 'him';
        turn *= Math.exp(-frame.delta * 4);
        animate(shown.head, frame);
        shown.rig.rotation.y = frame.pointer.x * 0.55 + turn * 2.4 + (frame.still ? 0 : Math.sin(frame.time * 0.5) * 0.12);
        shown.rig.rotation.x = frame.pointer.y * 0.12;
        blockLight(finish, 0, shown.rig);
      },
      render: () => {
        const line = clamp(split(), 0, 1);
        // Left of the line: the same person on the way in.
        her.head.setCut(LONG_CUTS.natural);
        him.head.setCut(CUTS.overgrown);
        for (const { head } of [her, him]) head.setShade(before[0], before[1]);
        finish.draw(scene, 0, line);
        her.head.setCut(herNow);
        him.head.setCut(hisNow);
        for (const { head } of [her, him]) head.setShade(root, tip);
        finish.draw(scene, line, 1);
      },
      lighten: pair.lighten,
      dispose: pair.dispose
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

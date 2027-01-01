import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Shape,
  ShaderMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3
} from 'three';
import { longHairVertex, type LongCut } from './longhair';
import { sculptHead, seeded, smooth, type Figure, type Order, type Roots, type Sculpted } from './sculpt';
import { detail, maps, reliefFragment, reliefVertex } from './surfaces';

/*
 * A barber's mannequin, sculpted from a distance field, with real strands for
 * hair, beard and brows. A haircut is a set of numbers, so any look can blend
 * into any other.
 */

export type { Figure };

/** Geometry and hair roots for one head, worked out once and shared by every scene. */
interface Model {
  bust: BufferGeometry;
  roots: Roots;
}
const models = new Map<string, Model>();

const wrap = ({ positions, normals, marks, shelter, index, roots }: Sculpted): Model => {
  const bust = new BufferGeometry();
  bust.setAttribute('position', new BufferAttribute(positions, 3));
  bust.setAttribute('normal', new BufferAttribute(normals, 3));
  bust.setAttribute('aMarks', new BufferAttribute(marks, 3));
  bust.setAttribute('aShelter', new BufferAttribute(shelter, 1));
  bust.setIndex(new BufferAttribute(index, 1));
  return { bust, roots };
};

const order = (figure: Figure, strands: number): Order => ({ figure, strands, fine: window.innerWidth >= 768 });

const sculptAway = (job: Order) =>
  new Promise<void>((resolve) => {
    let worker: Worker;
    try {
      worker = new Worker(new URL('./sculpt.worker.ts', import.meta.url), { type: 'module' });
    } catch {
      return resolve();
    }
    const end = () => {
      worker.terminate();
      resolve();
    };
    worker.onmessage = ({ data }: MessageEvent<Sculpted>) => {
      models.set(job.figure + job.strands, wrap(data));
      end();
    };
    // createHead does the work itself if this never arrives.
    worker.onerror = end;
    worker.postMessage(job);
  });

const waiting = new Map<number, Promise<unknown>>();
/** Sculpts both heads off the main thread, so the page never freezes. */
export function prepareHeads(strands: number) {
  let job = waiting.get(strands);
  if (!job) waiting.set(strands, (job = Promise.all([sculptAway(order('man', strands)), sculptAway(order('woman', strands))])));
  return job;
}

// --- Hair -----------------------------------------------------------------

export interface Cut {
  /** Strand lengths in head units; the skull is about 1.6 tall. */
  top: number;
  side: number;
  beard: number;
  /** How far hair stands off the scalp. */
  lift: number;
  /** Combed: -1 straight back, 1 forward. */
  sweep: number;
  /** Combed to one side. */
  part: number;
  /** Extra height at the fringe. */
  quiff: number;
  /** Hanging under its own weight. */
  droop: number;
  curl: number;
  mess: number;
  gloss: number;
}

const base: Cut = { top: 0.3, side: 0.03, beard: 0, lift: 0.5, sweep: -0.4, part: 0, quiff: 0, droop: 0, curl: 0, mess: 0.3, gloss: 0.5 };

export const CUTS = {
  grown: { ...base, top: 0.74, side: 0.3, beard: 0.24, lift: 0.22, sweep: -0.85, part: 0.35, droop: 0.15, curl: 0.12, mess: 0.28, gloss: 0.5 },
  overgrown: { ...base, top: 1.05, side: 0.75, beard: 0.38, lift: 0.3, sweep: -0.1, part: 0.35, droop: 0.95, curl: 0.28, mess: 1, gloss: 0.2 },
  quiff: { ...base, top: 0.46, side: 0.03, lift: 0.34, sweep: -1, part: 0.3, quiff: 1, mess: 0.14, gloss: 0.7 },
  crop: { ...base, top: 0.24, side: 0.028, lift: 0.42, sweep: 0.9, part: 0.12, mess: 0.6, gloss: 0.3 },
  buzz: { ...base, top: 0.055, side: 0.028, lift: 1, sweep: 0.1, mess: 0.2, gloss: 0.3 },
  slick: { ...base, top: 0.66, side: 0.14, lift: 0.1, sweep: -1, mess: 0.05, gloss: 1 },
  curls: { ...base, top: 0.5, side: 0.035, lift: 0.95, sweep: 0.15, curl: 1, mess: 0.7, gloss: 0.55 }
} satisfies Record<string, Cut>;

export const BEARDS = { clean: 0, stubble: 0.03, short: 0.1, full: 0.3 };

/** Any look can turn into any other look of the same kind. */
export const blendCut = <T extends Cut | LongCut>(a: T, b: T, t: number): T => {
  const out = { ...a } as Record<string, number>;
  const from = a as unknown as Record<string, number>;
  const to = b as unknown as Record<string, number>;
  for (const key of Object.keys(from)) out[key] = from[key] + (to[key] - from[key]) * t;
  return out as unknown as T;
};

const hairVertex = /* glsl */ `
  attribute vec3 aRoot, aNormal, aKind;
  attribute vec4 aSeed;
  uniform float uTop, uSide, uBeard, uLift, uSweep, uPart, uQuiff, uDroop, uCurl, uMess;
  uniform float uTime, uWind, uWidth, uGrow;
  uniform vec2 uPointer;
  varying vec3 vTangent, vView, vNormalV;
  varying float vAlong, vTone, vShade, vBeard;

  const float TAU = 6.2831853;
  const vec3 SKULL = vec3(0.0, 0.38, -0.1);
  const vec3 SKULL_R = vec3(0.735, 0.835, 0.905);

  vec3 strand(float s, float len, vec3 flow, vec3 bend, float lift, float curl, vec3 stray) {
    vec3 n = aNormal;
    vec3 p = aRoot + len * (n * lift * s * (1.0 - 0.45 * s) + flow * s + bend * s * s);
    p += stray * len * s;
    vec3 across = normalize(cross(n, flow + vec3(0.001, 0.002, 0.0)));
    float turn = s * len * 15.0 + aSeed.y * 1.4 + dot(aRoot, vec3(7.0, 5.0, 6.0));
    float coil = curl * min(1.0, s * 3.0) * min(0.075, len * 0.16);
    p += (across * cos(turn) + n * (sin(turn) + 0.6)) * coil;
    float give = len * len * s * s;
    p.x += give * (uWind * 0.05 * sin(uTime * 1.3 + aRoot.y * 3.0 + aSeed.x * 2.0) - uPointer.x * 0.07);

    // Lie on the skull, each strand at its own height, rather than in it.
    float rest = 1.008 + (0.012 + 0.13 * aSeed.z) * min(1.0, len * 1.6) * smoothstep(0.0, 0.25, s);
    vec3 q = (p - SKULL) / SKULL_R;
    float r = length(q);
    if (r < rest && aKind.x < 0.5) p = SKULL + q / r * rest * SKULL_R;
    return p;
  }

  void main() {
    float beard = step(0.5, aKind.x) * step(aKind.x, 1.5);
    float brow = step(1.5, aKind.x);
    float crown = aKind.y, fringe = aKind.z;

    float len = mix(uSide, uTop, crown) * (1.0 + 0.22 * fringe * uQuiff);
    vec3 down = normalize(vec3(0.0, -1.0, 0.0) + aNormal * aNormal.y);
    vec3 comb = vec3(uPart + aRoot.x * 0.25, 0.0, uSweep);
    vec3 flow = comb - aNormal * dot(comb, aNormal);
    flow = mix(down * 0.55, flow, clamp(crown + 0.25, 0.0, 1.0));
    vec3 bend = vec3(aRoot.x * 0.5, -1.0, 0.0) * uDroop * 0.75;
    float lift = uLift;

    // A quiff rises off the forehead, then rolls back.
    float roll = fringe * uQuiff;
    flow = mix(flow, vec3(uPart * 0.5, 0.85, 0.2), roll * 0.85);
    bend = mix(bend, vec3(uPart * 0.8, -0.3, -1.25), roll);
    lift *= 1.0 - 0.6 * roll;

    // Combed hair follows the curve of the head.
    bend -= aNormal * len * 1.1 * (1.0 - lift) * (1.0 - roll);

    flow = mix(flow, vec3(aRoot.x * 0.5, -0.9, 0.25), beard);
    bend = mix(bend, vec3(-aRoot.x * 0.55, -0.15, 0.0), beard);
    lift = mix(lift, 0.55, beard);
    len = mix(len, uBeard * (0.65 + 0.9 * smoothstep(-0.45, -0.85, aRoot.y)), beard);

    flow = mix(flow, vec3(sign(aRoot.x) * 1.0, 0.25 - abs(aRoot.x) * 0.9, 0.0), brow);
    bend *= 1.0 - brow;
    lift = mix(lift, 0.12, brow);
    len = mix(len, 0.1, brow);

    len *= (0.72 + 0.4 * aSeed.x) * uGrow;
    vec3 stray = (aSeed.yzw - 0.5) * uMess * mix(0.75, 0.5, beard) * (1.0 - brow);
    // Neighbours share a direction, which reads as tufts.
    vec3 tuft = vec3(sin(aRoot.x * 17.0 + aRoot.z * 9.0), 0.4 * sin(aRoot.y * 15.0), cos(aRoot.z * 16.0 + aRoot.x * 8.0));
    stray += tuft * uMess * 0.2 * (1.0 - brow) * (1.0 - beard);
    float curl = mix(uCurl, 0.35, beard) * (1.0 - brow);

    float s = position.y;
    vec3 pos = strand(s, len, flow, bend, lift, curl, stray);
    vec3 ahead = strand(s + 0.03, len, flow, bend, lift, curl, stray);
    vec4 view = modelViewMatrix * vec4(pos, 1.0);
    vec3 t = normalize((modelViewMatrix * vec4(ahead - pos + aNormal * 0.00001, 0.0)).xyz);
    vec3 eye = normalize(-view.xyz);
    float width = uWidth * mix(0.55, 1.0, smoothstep(0.02, 0.35, len)) * mix(1.0, 1.25, brow) * (1.0 - 0.75 * s * s) * step(0.004, len);
    view.xyz += normalize(cross(t, eye)) * position.x * width;

    vTangent = t;
    vView = eye;
    vNormalV = normalize((modelViewMatrix * vec4(normalize((pos - SKULL) / SKULL_R), 0.0)).xyz);
    if (beard + brow > 0.5) vNormalV = normalize((modelViewMatrix * vec4(aNormal, 0.0)).xyz);
    vAlong = s;
    vTone = aSeed.w;
    vShade = mix(1.0, 0.42 + 0.58 * s, min(1.0, len * 4.0));
    vBeard = beard + brow;
    gl_Position = projectionMatrix * view;
  }
`;

const hairFragment = /* glsl */ `
  uniform vec3 uRoot, uTip;
  uniform float uGloss;
  varying vec3 vTangent, vView, vNormalV;
  varying float vAlong, vTone, vShade, vBeard;

  float lobe(vec3 t, vec3 h, float power) {
    float d = dot(t, h);
    return pow(sqrt(max(0.0, 1.0 - d * d)), power);
  }

  void main() {
    vec3 tint = mix(uRoot, uTip, smoothstep(0.1, 0.95, vAlong + (vTone - 0.5) * 0.5) * (1.0 - 0.75 * vBeard));
    tint *= 0.72 + 0.56 * vTone;
    vec3 t = normalize(vTangent);
    vec3 eye = normalize(vView);
    vec3 n = normalize(vNormalV);
    vec3 key = normalize(vec3(0.5, 0.85, 0.7));
    vec3 h = normalize(key + eye);
    float wrap = 0.3 + 0.7 * smoothstep(-0.5, 0.9, dot(n, key));
    float jitter = (vTone - 0.5) * 0.25;
    vec3 color = tint * (0.3 + 0.9 * sqrt(max(0.0, 1.0 - pow(dot(t, key), 2.0)))) * wrap;
    color += (tint * 1.7 + 0.015) * lobe(normalize(t - eye * (0.12 - jitter)), h, 22.0) * mix(0.25, 0.9, uGloss) * wrap;
    color += (tint * 2.2 + vec3(0.12)) * lobe(normalize(t + eye * (0.06 + jitter)), h, 90.0) * mix(0.1, 0.9, uGloss) * wrap * (1.0 - 0.75 * vBeard);
    float rim = pow(1.0 - max(0.0, dot(n, eye)), 3.0);
    color += (tint + 0.04) * rim * 0.5;
    // Wet-look strands catch the cool light from behind.
    vec3 back = normalize(vec3(-0.85, 0.35, -0.4));
    color += vec3(0.5, 0.72, 0.8) * pow(max(0.0, dot(n, back)), 2.0) * lobe(t, normalize(back + eye), 30.0) * (0.25 + 0.6 * uGloss) * (0.4 + vTone);
    gl_FragColor = vec4(color * vShade, 1.0);
    #include <colorspace_fragment>
  }
`;

// --- Accessories ----------------------------------------------------------

/** Hinges, their screws and the nose pads. */
function addFittings(group: Group, steel: MeshStandardMaterial, x: number, y: number, z: number) {
  const pad = new MeshPhysicalMaterial({ color: '#d9c8b8', roughness: 0.3, clearcoat: 1, transparent: true, opacity: 0.75 });
  for (const side of [1, -1]) {
    const hinge = new Mesh(new BoxGeometry(0.035, 0.045, 0.05), steel);
    hinge.position.set(side * x, y, z);
    hinge.rotation.y = side * 0.5;
    const screw = new Mesh(new CylinderGeometry(0.009, 0.009, 0.056, 12), steel);
    screw.position.copy(hinge.position);
    const rest = new Mesh(new SphereGeometry(0.03, 16, 12), pad);
    rest.scale.set(0.45, 1.2, 0.8);
    rest.position.set(side * 0.098, 0.03, 0.9);
    rest.rotation.z = side * 0.35;
    group.add(hinge, screw, rest);
  }
}

/** Aviators, sitting on the nose with arms back to the ears. */
function createAviators(steel: MeshStandardMaterial) {
  const outline = new Shape();
  outline.moveTo(-0.185, 0.115);
  outline.bezierCurveTo(-0.06, 0.16, 0.12, 0.16, 0.2, 0.11);
  outline.bezierCurveTo(0.25, 0.02, 0.21, -0.13, 0.1, -0.185);
  outline.bezierCurveTo(-0.02, -0.23, -0.14, -0.13, -0.185, 0.0);
  outline.bezierCurveTo(-0.2, 0.05, -0.2, 0.09, -0.185, 0.115);
  const lensGeometry = new ExtrudeGeometry(outline, { depth: 0.012, bevelEnabled: false, curveSegments: 20 });
  const rim = outline.getPoints(18).slice(0, -1).map((p: Vector2) => new Vector3(p.x, p.y, 0.006));
  const rimGeometry = new TubeGeometry(new CatmullRomCurve3(rim, true), 110, 0.013, 8, true);
  const lens = new MeshPhysicalMaterial({ color: '#0a1517', roughness: 0.06, metalness: 0.35, clearcoat: 1, envMapIntensity: 1.3 });
  const group = new Group();
  for (const side of [1, -1]) {
    const half = new Group();
    half.add(new Mesh(lensGeometry, lens), new Mesh(rimGeometry, steel));
    half.position.set(side * 0.275, 0.1, 0.89);
    half.scale.x = side;
    half.rotation.y = side * 0.2;
    group.add(half);
    const arm = new CatmullRomCurve3([
      new Vector3(side * 0.46, 0.2, 0.83),
      new Vector3(side * 0.645, 0.2, 0.58),
      new Vector3(side * 0.745, 0.18, 0.1),
      new Vector3(side * 0.755, 0.14, -0.1),
      new Vector3(side * 0.72, 0.0, -0.22)
    ]);
    group.add(new Mesh(new TubeGeometry(arm, 50, 0.012, 8), steel));
  }
  addFittings(group, steel, 0.47, 0.19, 0.835);
  for (const [y, arc] of [[0.205, 0.005], [0.14, 0.03]]) {
    const bar = new CatmullRomCurve3([new Vector3(-0.1, y, 0.925), new Vector3(0, y + arc, 0.95), new Vector3(0.1, y, 0.925)]);
    group.add(new Mesh(new TubeGeometry(bar, 20, 0.012, 8), steel));
  }
  return group;
}

/** Oversized frames with an upswept corner. */
function createCatEyes(steel: MeshStandardMaterial) {
  const outline = new Shape();
  outline.moveTo(-0.185, 0.09);
  outline.bezierCurveTo(-0.13, 0.165, 0.12, 0.165, 0.275, 0.19);
  outline.bezierCurveTo(0.285, 0.02, 0.23, -0.2, 0.04, -0.215);
  outline.bezierCurveTo(-0.15, -0.22, -0.22, -0.03, -0.185, 0.09);
  const frame = detail(new MeshPhysicalMaterial({ color: '#120709', roughness: 0.25, clearcoat: 0.8, envMapIntensity: 0.6 }), { map: 'skin', scale: 3, bump: 0.05, rough: 0.2 });
  const lens = new MeshPhysicalMaterial({ color: '#1c0a0e', roughness: 0.06, metalness: 0.3, clearcoat: 1, envMapIntensity: 0.9 });
  const rim = outline.getPoints(18).slice(0, -1).map((p: Vector2) => new Vector3(p.x, p.y, 0.008));
  const rimGeometry = new TubeGeometry(new CatmullRomCurve3(rim, true), 110, 0.022, 10, true);
  const lensGeometry = new ExtrudeGeometry(outline, { depth: 0.012, bevelEnabled: false, curveSegments: 20 });
  const group = new Group();
  for (const side of [1, -1]) {
    const half = new Group();
    half.add(new Mesh(lensGeometry, lens), new Mesh(rimGeometry, frame));
    half.position.set(side * 0.255, 0.1, 0.87);
    half.scale.x = side;
    half.rotation.y = side * 0.2;
    group.add(half);
    const arm = new CatmullRomCurve3([
      new Vector3(side * 0.5, 0.26, 0.79), new Vector3(side * 0.65, 0.22, 0.55), new Vector3(side * 0.745, 0.18, 0.1), new Vector3(side * 0.755, 0.14, -0.1)
    ]);
    group.add(new Mesh(new TubeGeometry(arm, 40, 0.014, 8), steel));
  }
  addFittings(group, steel, 0.5, 0.25, 0.8);
  const bar = new CatmullRomCurve3([new Vector3(-0.1, 0.15, 0.9), new Vector3(0, 0.18, 0.925), new Vector3(0.1, 0.15, 0.9)]);
  group.add(new Mesh(new TubeGeometry(bar, 20, 0.018, 8), frame));
  return group;
}

export function createHead<F extends Figure>(figure: F, scalp: number, steel: MeshStandardMaterial) {
  const isMan = figure === 'man';
  let model = models.get(figure + scalp);
  if (!model) models.set(figure + scalp, (model = wrap(sculptHead(order(figure, scalp)))));
  const { bust: surface, roots } = model;

  const shadow = { uHair: { value: new Color('#140c09') }, uScalp: { value: 0.9 }, uJaw: { value: 0.5 }, uFade: { value: 0 }, uCape: { value: new Color('#0b3b41') }, uLip: { value: new Color('#8e2f2c') }, uHer: { value: isMan ? 0 : 1 }, uPores: { value: maps.skin() }, uCloth: { value: maps.cloth() }, uDrops: { value: maps.drops() } };
  const skin = new MeshPhysicalMaterial({ clearcoat: 1, color: isMan ? '#8a5740' : '#a36c52', roughness: isMan ? 0.6 : 0.5, envMapIntensity: 0.32 });
  skin.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shadow);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aMarks;\nattribute float aShelter;\nvarying vec3 vMarks;\nvarying float vShelter;\n' + reliefVertex)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMarks = aMarks;\nvShelter = aShelter;\nvSpot = position;\nvFacing = normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vMarks;\nvarying float vShelter;\nuniform sampler2D uPores, uCloth, uDrops;\nuniform vec3 uHair, uCape, uLip;\nuniform float uScalp, uJaw, uFade, uHer;\n' + reliefFragment)
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float cape = vMarks.z;
        vec3 facing = normalize(vFacing);
        vec4 pores = relief(uPores, vSpot * 2.6, facing);
        vec4 weave = relief(uCloth, vSpot * 2.4, facing);
        vec4 beads = relief(uDrops, vSpot * 1.15, facing) * cape;
        float water = smoothstep(0.02, 0.2, beads.w);
        float blotch = texture2D(uPores, vSpot.xy * 0.45 + vSpot.z * 0.2).a - 0.5;
        // Blood shows at the nose, cheeks and ears.
        float flush = exp(-pow(length((vec3(abs(vSpot.x), vSpot.yz) - vec3(0.36, -0.14, 0.72)) / vec3(0.24, 0.2, 0.4)), 2.0))
          + 0.8 * exp(-pow(length((vSpot - vec3(0.0, -0.16, 1.0)) / vec3(0.12, 0.12, 0.2)), 2.0))
          + 0.8 * smoothstep(0.74, 0.82, abs(vSpot.x)) * step(-0.3, vSpot.y);
        diffuseColor.rgb *= 1.0 + 0.16 * blotch + 0.14 * (pores.w - 0.6);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(1.08, 0.9, 0.88), min(1.0, flush) * 0.8);
        // Cropped sides let more skin through towards the ears: a fade.
        float fade = mix(1.0, smoothstep(-0.25, 0.65, vSpot.y), uFade);
        diffuseColor.rgb = mix(diffuseColor.rgb, uHair, vMarks.x * uScalp * fade);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(uHair, uLip, uHer), vMarks.y * mix(uJaw, 0.85, uHer));
        diffuseColor.rgb = mix(diffuseColor.rgb, uCape * (0.82 + 0.3 * weave.w), cape);
        float lip = vMarks.y * uHer;`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor + (0.6 - pores.w) * 0.25 - 0.1 * lip, 0.62 - 0.15 * weave.w, cape);`
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        normal = tilt(normal, mix(pores.xyz * 0.3, weave.xyz * 0.3 * (1.0 - water) + beads.xyz * 0.5, cape));`
      )
      .replace('#include <clearcoat_normal_fragment_maps>', 'clearcoatNormal = tilt(clearcoatNormal, beads.xyz * 0.9 + pores.xyz * 0.12 * (1.0 - cape));')
      .replace(
        '#include <lights_physical_fragment>',
        `#include <lights_physical_fragment>
        // Skin has a little natural oil, lipstick shines, and the cape is rained on.
        float oil = 0.1 + 0.2 * min(1.0, flush);
        material.clearcoat = mix(mix(oil, 0.3, lip), mix(0.55, 1.0, water), cape) * vShelter;
        material.clearcoatRoughness = mix(mix(0.42, 0.28, lip), mix(0.24, 0.04, water), cape);`
      )
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        // Light travels a little way under skin, so the edge of a shadow glows red.
        float facingSun = dot(normal, directionalLights[0].direction);
        float band = smoothstep(-0.45, 0.05, facingSun) * smoothstep(0.5, 0.05, facingSun);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(0.24, 0.05, 0.03) * band * (1.0 - cape) * vShelter;`
      )
      .replace(
        '#include <aomap_fragment>',
        `reflectedLight.indirectDiffuse *= vShelter;
        reflectedLight.directDiffuse *= mix(1.0, vShelter, 0.45);
        reflectedLight.indirectSpecular *= vShelter * vShelter;
        clearcoatSpecularIndirect *= vShelter;`
      );
  };
  const body = new Mesh(surface, skin);
  body.castShadow = body.receiveShadow = true;

  // Long strands turn more, so they need more joints.
  const segments = isMan ? 12 : 22;
  const geometry = new InstancedBufferGeometry();
  const positions: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= segments; i++) {
    positions.push(-1, i / segments, 0, 1, i / segments, 0);
    if (i < segments) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  const count = roots.root.length / 3;
  const random = seeded(5);
  geometry.setAttribute('aRoot', new InstancedBufferAttribute(roots.root, 3));
  geometry.setAttribute('aNormal', new InstancedBufferAttribute(roots.normal, 3));
  geometry.setAttribute('aKind', new InstancedBufferAttribute(roots.kind, 3));
  geometry.setAttribute('aSeed', new InstancedBufferAttribute(Float32Array.from({ length: count * 4 }, random), 4));
  geometry.instanceCount = count;

  const width = 0.0062 * Math.sqrt(9000 / scalp);
  const uniforms = {
    uTop: { value: 1 }, uSide: { value: 1 }, uBeard: { value: 0 }, uLift: { value: 0 }, uSweep: { value: 0 }, uPart: { value: 0 },
    uQuiff: { value: 0 }, uDroop: { value: 0 }, uCurl: { value: 0 }, uMess: { value: 0 }, uGloss: { value: 0.5 },
    uTime: { value: 0 }, uWind: { value: 1 }, uWidth: { value: width }, uGrow: { value: 1 }, uPointer: { value: new Vector2() },
    uHem: { value: -1.5 }, uLayer: { value: 0 }, uWave: { value: 0 }, uVolume: { value: 0.5 }, uBang: { value: 0 }, uBun: { value: 0 },
    uRoot: { value: new Color('#150d0a') }, uTip: { value: new Color('#3a2116') }
  };
  const material = new ShaderMaterial({ vertexShader: isMan ? hairVertex : longHairVertex, fragmentShader: hairFragment, uniforms, side: DoubleSide });
  const hair = new Mesh(geometry, material);
  hair.frustumCulled = false;

  const group = new Group();
  const glasses = isMan ? createAviators(steel) : createCatEyes(steel);
  glasses.traverse((part) => (part.castShadow = true));
  group.add(body, hair, glasses);

  return {
    group,
    glasses,
    uniforms,
    cape: shadow.uCape.value,
    /** Points on the face and hair, for the dust to gather on. */
    surface,
    setCut: (look: F extends 'man' ? Cut : LongCut) => {
      if (!isMan) {
        const cut = look as LongCut;
        uniforms.uHem.value = cut.hem;
        uniforms.uLayer.value = cut.layer;
        uniforms.uWave.value = cut.wave;
        uniforms.uVolume.value = cut.volume;
        uniforms.uPart.value = cut.part;
        uniforms.uBang.value = cut.bang;
        uniforms.uBun.value = cut.bun;
        uniforms.uMess.value = cut.mess;
        uniforms.uGloss.value = cut.gloss;
        shadow.uScalp.value = 0.95;
        return;
      }
      const cut = look as Cut;
      uniforms.uTop.value = cut.top;
      uniforms.uSide.value = cut.side;
      uniforms.uBeard.value = cut.beard;
      uniforms.uLift.value = cut.lift;
      uniforms.uSweep.value = cut.sweep;
      uniforms.uPart.value = cut.part;
      uniforms.uQuiff.value = cut.quiff;
      uniforms.uDroop.value = cut.droop;
      uniforms.uCurl.value = cut.curl;
      uniforms.uMess.value = cut.mess;
      uniforms.uGloss.value = cut.gloss;
      shadow.uFade.value = 1 - smooth(0.05, 0.3, cut.side);
      shadow.uScalp.value = 0.92;
      shadow.uJaw.value = Math.min(0.82, smooth(0, 0.03, cut.beard) * 0.5 + cut.beard * 1.4);
    },
    setShade: (root: Color, tip: Color) => {
      uniforms.uRoot.value.copy(root);
      uniforms.uTip.value.copy(tip);
      shadow.uHair.value.copy(root).lerp(tip, 0.15);
    },
    /** Fewer, thicker strands cover the same area. */
    thin: (quality: number) => {
      geometry.instanceCount = count;
      uniforms.uWidth.value = width / Math.sqrt(quality);
      // Roots are planted in random order, so any slice is an even sample.
      geometry.instanceCount = Math.round(count * quality);
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
      skin.dispose();
      surface.dispose();
    }
  };
}

export type Head = ReturnType<typeof createHead<Figure>>;

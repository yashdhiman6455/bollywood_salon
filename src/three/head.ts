import {
  BoxGeometry,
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
import { detail, maps, reliefFragment, reliefVertex } from './surfaces';

/*
 * A barber's mannequin, sculpted from a distance field, with real strands for
 * hair, beard and brows. A haircut is a set of numbers, so any look can blend
 * into any other.
 */

export type Figure = 'man' | 'woman';
const CENTRE = new Vector3(0, -0.1, 0);

// --- Sculpture ------------------------------------------------------------

const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
/** The reverse of `smin`: the first shape with the second carved out of it. */
const carve = (a: number, b: number, k: number) => -smin(-a, b, k);
const ellipsoid = (x: number, y: number, z: number, rx: number, ry: number, rz: number) => {
  const k0 = Math.hypot(x / rx, y / ry, z / rz);
  const k1 = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz));
  return k1 === 0 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1;
};
const capsule = (x: number, y: number, z: number, a: number[], b: number[], r0: number, r1: number) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const p = [x - a[0], y - a[1], z - a[2]];
  const t = Math.min(1, Math.max(0, (p[0] * d[0] + p[1] * d[1] + p[2] * d[2]) / (d[0] * d[0] + d[1] * d[1] + d[2] * d[2])));
  return Math.hypot(p[0] - d[0] * t, p[1] - d[1] * t, p[2] - d[2] * t) - (r0 + (r1 - r0) * t);
};

/** The measurements that differ between the two busts. */
const SHAPES = {
  man: {
    face: [0.55, 0.78, 0.6], jaw: [0.36, 0.19, 0.24], chin: [0.3, 0.19, 0.25, 0.76], brow: 0.1, cheek: [-0.1, 0.15],
    nose: [0.055, 0.085, 0.98], nostril: 0.06, lips: [0.17, 0.036, 0.14, 0.042, 0.07], neck: [0.43, 0.46], shoulders: 1.55
  },
  woman: {
    face: [0.53, 0.7, 0.6], jaw: [0.29, 0.17, 0.25], chin: [0.2, 0.15, 0.23, 0.71], brow: 0.065, cheek: [-0.08, 0.165],
    nose: [0.04, 0.062, 0.94], nostril: 0.044, lips: [0.145, 0.046, 0.125, 0.058, 0.088], neck: [0.33, 0.36], shoulders: 1.34
  }
};
type Build = (typeof SHAPES)[Figure];

/** Signed distance to the bust. It is symmetric, so x is folded. */
function bust(px: number, y: number, z: number, f: Build) {
  const x = Math.abs(px);
  let d = ellipsoid(x, y - 0.38, z + 0.1, 0.73, 0.83, 0.9);
  d = smin(d, ellipsoid(x, y + 0.18, z - 0.2, f.face[0], f.face[1], f.face[2]), 0.18);
  d = smin(d, ellipsoid(x - f.jaw[0], y + 0.5, z - 0.05, f.jaw[1], f.jaw[2], 0.34), 0.22);
  d = smin(d, ellipsoid(x, y + f.chin[3], z - 0.5, f.chin[0], f.chin[1], f.chin[2]), 0.2);
  d = smin(d, capsule(x, y, z, [0, 0.27, 0.74], [0.34, 0.24, 0.6], f.brow, f.brow * 0.8), 0.14);
  d = smin(d, ellipsoid(x - 0.34, y - f.cheek[0], z - 0.58, f.cheek[1], 0.12, 0.14), 0.18);
  d = smin(d, capsule(x, y, z, [0, 0.16, 0.8], [0, -0.17, f.nose[2]], f.nose[0], f.nose[1]), 0.09);
  d = smin(d, ellipsoid(x - f.nostril * 1.4, y + 0.19, z - 0.89, f.nostril, 0.05, 0.07), 0.05);
  d = smin(d, ellipsoid(x, y + 0.435, z - 0.8, f.lips[0], f.lips[1], f.lips[4]), 0.05);
  d = smin(d, ellipsoid(x, y + 0.5, z - 0.79, f.lips[2], f.lips[3], f.lips[4] + 0.005), 0.04);
  // Closed eyes under the glasses, each with a lid line.
  if (z > 0.4 && y > -0.1 && y < 0.3) {
    d = smin(d, ellipsoid(x - 0.25, y - 0.09, z - 0.66, 0.125, 0.075, 0.085), 0.04);
    const lid = y - 0.06 + 0.9 * (x - 0.25) ** 2 * -1;
    d += 0.012 * Math.exp(-((lid / 0.011) ** 2)) * smooth(0.13, 0.08, Math.abs(x - 0.25));
  }
  // Nostrils, the groove above the lip and the line between the lips.
  if (z > 0.5 && y < -0.1 && y > -0.62) {
    d = carve(d, ellipsoid(x - f.nostril * 1.15, y + 0.25, z - 0.92, f.nostril * 0.42, 0.03, 0.045), 0.03);
    d += 0.008 * Math.exp(-((x / 0.028) ** 2)) * smooth(-0.4, -0.36, y) * smooth(-0.26, -0.3, y);
    const mouth = y + 0.468 - 0.25 * x * x;
    d += 0.02 * Math.exp(-((mouth / 0.014) ** 2)) * smooth(f.lips[0] + 0.02, f.lips[0] - 0.05, x);
  }
  d = smin(d, ellipsoid(x - 0.75, y + 0.02, z + 0.06, 0.075, 0.2, 0.125), 0.05);
  // The bowl of the ear and the fold above it.
  if (x > 0.6) {
    d = carve(d, ellipsoid(x - 0.835, y + 0.045, z + 0.02, 0.05, 0.075, 0.05), 0.025);
    d = carve(d, ellipsoid(x - 0.835, y - 0.085, z + 0.07, 0.03, 0.045, 0.055), 0.03);
  }
  d = smin(d, capsule(x, y, z, [0, -0.5, -0.16], [0, -1.6, -0.22], f.neck[0], f.neck[1]), 0.14);
  // The salon cape.
  d = smin(d, ellipsoid(x, y + 2.18, z + 0.16, f.shoulders, 0.72, 0.82), 0.16);
  // It hangs in folds from the collar.
  if (y < -1.4) {
    const a = Math.atan2(x, z + 0.16);
    d += (0.013 * Math.sin(a * 6 + Math.sin(a * 2.3) * 1.5 + y) + 0.004 * Math.sin(a * 15 + y * 3)) * smooth(-1.42, -1.95, y);
  }
  d = smin(d, capsule(x, y, z, [0, -1.36, -0.2], [0, -1.44, -0.2], f.neck[0] + 0.07, f.neck[1] + 0.06), 0.06);
  return d;
}

/** Walks in from outside along a ray until it meets the surface. */
function cast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, f: Build) {
  let t = 2.6;
  for (let i = 0; i < 48; i++) {
    const d = bust(ox + dx * t, oy + dy * t, oz + dz * t, f);
    if (d < 0.0008) break;
    t -= d * 0.92;
    if (t <= 0) return 0;
  }
  return t;
}

function normalAt(p: Vector3, f: Build) {
  const e = 0.004;
  return new Vector3(
    bust(p.x + e, p.y, p.z, f) - bust(p.x - e, p.y, p.z, f),
    bust(p.x, p.y + e, p.z, f) - bust(p.x, p.y - e, p.z, f),
    bust(p.x, p.y, p.z + e, f) - bust(p.x, p.y, p.z - e, f)
  ).normalize();
}

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const table = (stops: number[][], at: number) => {
  for (let i = 1; i < stops.length; i++) {
    if (at <= stops[i][0]) {
      const [x0, y0] = stops[i - 1];
      const [x1, y1] = stops[i];
      return y0 + ((y1 - y0) * (at - x0)) / (x1 - x0);
    }
  }
  return stops[stops.length - 1][1];
};

/** Lowest point hair grows from, by angle: 0 is the face, pi the nape. */
const HAIRLINE = [[0, 0.74], [0.35, 0.73], [0.6, 0.66], [0.8, 0.5], [1.05, 0.38], [1.2, 0.02], [1.42, 0.0], [1.5, 0.24], [1.85, 0.24], [2.0, -0.1], [2.4, -0.42], [3.15, -0.5]];

const scalpAt = (p: Vector3) => {
  const angle = Math.abs(Math.atan2(p.x, p.z + 0.05));
  return smooth(-0.015, 0.05, p.y - table(HAIRLINE, angle));
};

const beardAt = (p: Vector3) => {
  const angle = Math.abs(Math.atan2(p.x, p.z + 0.05));
  const upper = table([[0, -0.27], [0.2, -0.27], [0.3, -0.36], [0.6, -0.34], [1.0, -0.16], [1.2, 0.04], [1.42, 0.04]], angle);
  const lips = Math.hypot(p.x / 0.2, (p.y + 0.475) / 0.085);
  const underJaw = smooth(-1.0, -0.9, p.y);
  return (
    smooth(0, 0.05, upper - p.y) * underJaw * smooth(1.44, 1.36, angle) * smooth(0.95, 1.1, lips) * smooth(-0.05, 0.05, p.z)
  );
};

/** Where lipstick goes on her: the two lips and nothing else. */
const lipsAt = (p: Vector3) =>
  p.z < 0.6 ? 0 : smooth(1.12, 0.86, Math.hypot(p.x / 0.17, (p.y + 0.468) / (0.088 - 0.1 * Math.abs(p.x))));

function sculpt(figure: Figure) {
  const f = SHAPES[figure];
  const fine = window.innerWidth >= 768;
  const rows = fine ? 340 : 260;
  const columns = fine ? 250 : 190;
  const positions: number[] = [];
  const normals: number[] = [];
  const marks: number[] = [];
  const shelter: number[] = [];
  const index: number[] = [];
  const point = new Vector3();
  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    // Rays fan out over the face and skull, then drop level down the neck.
    const fan = Math.min(1, v / 0.68);
    const pitch = (1 - fan) * (Math.PI / 2 - 0.001) - fan * 0.5;
    const drop = Math.max(0, (v - 0.68) / 0.32);
    for (let c = 0; c <= columns; c++) {
      // More columns where the face is.
      const turn = (c / columns) * Math.PI * 2;
      const a = turn - 0.42 * Math.sin(turn);
      const flat = Math.cos(pitch);
      const dir = [Math.sin(a) * flat, Math.sin(pitch), Math.cos(a) * flat];
      const oy = CENTRE.y - drop * 2;
      const t = cast(0, oy, -0.12 * drop, dir[0], dir[1], dir[2], f);
      point.set(dir[0] * t, oy + dir[1] * t, -0.12 * drop + dir[2] * t);
      const n = normalAt(point, f);
      positions.push(point.x, point.y, point.z);
      normals.push(n.x, n.y, n.z);
      // How closed in the surface is here: light fades in creases and under the chin.
      let shut = 0;
      for (let k = 1; k <= 4; k++) {
        const h = 0.022 * k * k;
        shut += Math.max(0, h - bust(point.x + n.x * h, point.y + n.y * h, point.z + n.z * h, f)) / h / 2 ** (k * 0.5);
      }
      shelter.push(Math.max(0.15, 1 - shut * 0.62));
      const cape = smooth(-1.25, -1.33, point.y);
      marks.push(cape > 0 ? 0 : scalpAt(point), cape > 0 ? 0 : figure === 'man' ? beardAt(point) : lipsAt(point), cape);
      if (r < rows && c < columns) {
        const i = r * (columns + 1) + c;
        index.push(i, i + columns + 1, i + 1, i + 1, i + columns + 1, i + columns + 2);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3));
  geometry.setAttribute('aMarks', new Float32BufferAttribute(marks, 3));
  geometry.setAttribute('aShelter', new Float32BufferAttribute(shelter, 1));
  geometry.setIndex(index);
  return geometry;
}

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

interface Roots {
  root: number[];
  normal: number[];
  /** x: 0 scalp, 1 beard, 2 brow. y: crown weight. z: fringe weight. */
  kind: number[];
}

function plant(figure: Figure, scalp: number, beard: number, brow: number): Roots {
  const f = SHAPES[figure];
  const browWidth = figure === 'man' ? 0.035 : 0.017;
  const random = seeded(11);
  const out: Roots = { root: [], normal: [], kind: [] };
  const left = [scalp, beard, brow];
  const p = new Vector3();
  for (let tries = 0; tries < 400000 && left.some((n) => n > 0); tries++) {
    const y = random() * 1.75 - 0.75;
    const a = random() * Math.PI * 2;
    const flat = Math.sqrt(Math.max(0, 1 - y * y));
    const dy = Math.max(-0.75, Math.min(1, y));
    const d = new Vector3(Math.sin(a) * flat, dy, Math.cos(a) * flat).normalize();
    let kind = -1;
    // Skip the costly cast when nothing could grow in that direction.
    if (left[0] <= 0 && dy > 0.55) continue;
    const t = cast(CENTRE.x, CENTRE.y, CENTRE.z, d.x, d.y, d.z, f);
    p.copy(d).multiplyScalar(t).add(CENTRE);
    const angle = Math.atan2(Math.abs(p.x), p.z + 0.05);
    const arch = 0.305 + 0.05 * Math.sin(Math.min(1, (Math.abs(p.x) - 0.1) / 0.34) * 2.4);
    if (Math.abs(p.x) > 0.1 && Math.abs(p.x) < 0.43 && p.z > 0.3 && Math.abs(p.y - arch) < browWidth) kind = 2;
    else if (random() < scalpAt(p)) kind = 0;
    else if (random() < beardAt(p)) kind = 1;
    if (kind < 0 || left[kind] <= 0) continue;
    left[kind]--;
    const n = normalAt(p, f);
    out.root.push(p.x, p.y, p.z);
    out.normal.push(n.x, n.y, n.z);
    out.kind.push(kind, smooth(0.42, 0.9, p.y), smooth(1.15, 0.2, angle) * smooth(0.6, 0.8, p.y));
  }
  return out;
}

const bustCache = new Map<Figure, BufferGeometry>();
const rootCache = new Map<string, Roots>();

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
  let bustGeometry = bustCache.get(figure);
  if (!bustGeometry) {
    bustGeometry = sculpt(figure);
    bustCache.set(figure, bustGeometry);
  }
  const surface = bustGeometry;
  let roots = rootCache.get(figure + scalp);
  if (!roots) {
    roots = plant(figure, scalp, isMan ? Math.round(scalp * 0.42) : 0, isMan ? 420 : 260);
    rootCache.set(figure + scalp, roots);
  }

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
  const body = new Mesh(bustGeometry, skin);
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
  geometry.setAttribute('aRoot', new InstancedBufferAttribute(new Float32Array(roots.root), 3));
  geometry.setAttribute('aNormal', new InstancedBufferAttribute(new Float32Array(roots.normal), 3));
  geometry.setAttribute('aKind', new InstancedBufferAttribute(new Float32Array(roots.kind), 3));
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

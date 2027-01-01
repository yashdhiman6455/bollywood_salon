import { Vector3 } from 'three';

/*
 * The shape of each head and where its hair grows. Nothing here touches the
 * page, so it can run in a worker.
 */

export type Figure = 'man' | 'woman';
const CENTRE = new Vector3(0, -0.1, 0);

// --- Sculpture ------------------------------------------------------------

/** Much quicker than Math.hypot, and this runs millions of times. */
const len = (x: number, y: number, z = 0) => Math.sqrt(x * x + y * y + z * z);
const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
/** The reverse of `smin`: the first shape with the second carved out of it. */
const carve = (a: number, b: number, k: number) => -smin(-a, b, k);
const ellipsoid = (x: number, y: number, z: number, rx: number, ry: number, rz: number) => {
  const k0 = len(x / rx, y / ry, z / rz);
  const k1 = len(x / (rx * rx), y / (ry * ry), z / (rz * rz));
  return k1 === 0 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1;
};
const capsule = (x: number, y: number, z: number, a: number[], b: number[], r0: number, r1: number) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const p = [x - a[0], y - a[1], z - a[2]];
  const t = Math.min(1, Math.max(0, (p[0] * d[0] + p[1] * d[1] + p[2] * d[2]) / (d[0] * d[0] + d[1] * d[1] + d[2] * d[2])));
  return len(p[0] - d[0] * t, p[1] - d[1] * t, p[2] - d[2] * t) - (r0 + (r1 - r0) * t);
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
function cast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, f: Build, hint = 2.6) {
  let t = hint;
  // A hint that starts inside is no use.
  if (hint < 2.6 && bust(ox + dx * t, oy + dy * t, oz + dz * t, f) < 0.02) t = 2.6;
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

export const smooth = (a: number, b: number, v: number) => {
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
  const lips = len(p.x / 0.2, (p.y + 0.475) / 0.085);
  const underJaw = smooth(-1.0, -0.9, p.y);
  return (
    smooth(0, 0.05, upper - p.y) * underJaw * smooth(1.44, 1.36, angle) * smooth(0.95, 1.1, lips) * smooth(-0.05, 0.05, p.z)
  );
};

/** Where lipstick goes on her: the two lips and nothing else. */
const lipsAt = (p: Vector3) =>
  p.z < 0.6 ? 0 : smooth(1.12, 0.86, len(p.x / 0.17, (p.y + 0.468) / (0.088 - 0.1 * Math.abs(p.x))));

function sculpt(figure: Figure, fine: boolean) {
  const f = SHAPES[figure];
  const rows = fine ? 340 : 260;
  const columns = fine ? 250 : 190;
  const positions: number[] = [];
  const normals: number[] = [];
  const marks: number[] = [];
  const shelter: number[] = [];
  const index: number[] = [];
  const point = new Vector3();
  const last = new Float32Array(columns + 1).fill(2.6);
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
      const t = cast(0, oy, -0.12 * drop, dir[0], dir[1], dir[2], f, Math.min(2.6, last[c] + 0.12));
      last[c] = t;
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
  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    marks: new Float32Array(marks),
    shelter: new Float32Array(shelter),
    index: new Uint32Array(index)
  };
}

export function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

export interface Roots {
  root: Float32Array;
  normal: Float32Array;
  /** x: 0 scalp, 1 beard, 2 brow. y: crown weight. z: fringe weight. */
  kind: Float32Array;
}

function plant(figure: Figure, scalp: number, beard: number, brow: number): Roots {
  const f = SHAPES[figure];
  const browWidth = figure === 'man' ? 0.035 : 0.017;
  const random = seeded(11);
  const out = { root: [] as number[], normal: [] as number[], kind: [] as number[] };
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
    const t = cast(CENTRE.x, CENTRE.y, CENTRE.z, d.x, d.y, d.z, f, 1.5);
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
  return { root: new Float32Array(out.root), normal: new Float32Array(out.normal), kind: new Float32Array(out.kind) };
}

export interface Order {
  figure: Figure;
  strands: number;
  fine: boolean;
}

export type Sculpted = ReturnType<typeof sculptHead>;

export function sculptHead({ figure, strands, fine }: Order) {
  const isMan = figure === 'man';
  return {
    ...sculpt(figure, fine),
    roots: plant(figure, strands, isMan ? Math.round(strands * 0.42) : 0, isMan ? 420 : 260)
  };
}

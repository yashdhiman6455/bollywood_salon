import { DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, type MeshStandardMaterial } from 'three';

/*
 * Tiling surface maps, drawn in code so there is nothing to download.
 * Each texel holds the slope of the surface (r, g), its height (b) and a
 * slow cloud of noise (a).
 */

const SIZE = 256;

function seeded(seed: number) {
  let value = seed;
  return () => (value = (value * 1664525 + 1013904223) % 4294967296) / 4294967296;
}

/** Smooth noise that repeats every `nx` by `ny` cells. */
function tiledNoise(nx: number, ny: number, seed: number) {
  const random = seeded(seed);
  const grid = Float32Array.from({ length: nx * ny }, random);
  const ease = (t: number) => t * t * (3 - 2 * t);
  return (u: number, v: number) => {
    const x = u * nx;
    const y = v * ny;
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = ease(x - x0);
    const fy = ease(y - y0);
    const at = (i: number, j: number) => grid[(j % ny) * nx + (i % nx)];
    const top = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * fx;
    const low = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * fx;
    return top + (low - top) * fy;
  };
}

function bake(height: (u: number, v: number) => number, steep: number) {
  const heights = new Float32Array(SIZE * SIZE);
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) heights[y * SIZE + x] = height(x / SIZE, y / SIZE);
  const octaves = [tiledNoise(4, 4, 3), tiledNoise(8, 8, 4), tiledNoise(16, 16, 5), tiledNoise(32, 32, 6)];
  const at = (x: number, y: number) => heights[((y + SIZE) % SIZE) * SIZE + ((x + SIZE) % SIZE)];
  const byte = (value: number) => Math.max(0, Math.min(255, Math.round(value)));
  const data = new Uint8Array(SIZE * SIZE * 4);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const i = (y * SIZE + x) * 4;
      let cloud = 0;
      octaves.forEach((noise, o) => (cloud += noise(x / SIZE, y / SIZE) / 2 ** (o + 1)));
      data[i] = byte(128 + (at(x + 1, y) - at(x - 1, y)) * steep * 127);
      data[i + 1] = byte(128 + (at(x, y + 1) - at(x, y - 1)) * steep * 127);
      data[i + 2] = byte(at(x, y) * 255);
      data[i + 3] = byte((cloud / 0.9375) * 255);
    }
  }
  const texture = new DataTexture(data, SIZE, SIZE);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/** Pores joined by fine creases. */
function skinMap() {
  const cells = 26;
  const random = seeded(21);
  const points = Float32Array.from({ length: cells * cells * 2 }, random);
  return bake((u, v) => {
    const x = u * cells;
    const y = v * cells;
    let near = 9;
    let next = 9;
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) {
        const cx = Math.floor(x) + i;
        const cy = Math.floor(y) + j;
        const k = (((cy + cells) % cells) * cells + ((cx + cells) % cells)) * 2;
        const d = Math.hypot(cx + 0.15 + points[k] * 0.7 - x, cy + 0.15 + points[k + 1] * 0.7 - y);
        if (d < near) [near, next] = [d, near];
        else if (d < next) next = d;
      }
    }
    return 0.35 + 0.4 * Math.min(1, (next - near) * 2.6) - 0.35 * Math.exp(-((near / 0.2) ** 2));
  }, 1.5);
}

/** Twill, for the cape. */
function clothMap() {
  const threads = 32;
  return bake((u, v) => {
    const x = u * threads;
    const y = v * threads;
    const over = (Math.floor(x) + Math.floor(y)) % 4 < 2;
    const round = (t: number) => Math.sin(Math.PI * (t - Math.floor(t)));
    return over ? 0.45 + 0.5 * round(x) : 0.15 + 0.5 * round(y);
  }, 0.8);
}

/** Fine lines left by polishing. */
function brushedMap() {
  const wide = tiledNoise(5, 128, 31);
  const fine = tiledNoise(9, 256, 32);
  return bake((u, v) => wide(u, v) * 0.55 + fine(u, v) * 0.45, 0.5);
}

/** Water beads of mixed sizes that never touch. */
function dropsMap() {
  const random = seeded(41);
  const beads: number[][] = [];
  for (let tries = 0; tries < 5000 && beads.length < 150; tries++) {
    const r = 0.007 + 0.03 * random() ** 3.2;
    const x = random();
    const y = random();
    const gap = (a: number, b: number) => Math.min(Math.abs(a - b), 1 - Math.abs(a - b));
    if (beads.every((b) => Math.hypot(gap(x, b[0]), gap(y, b[1])) > (r + b[2]) * 1.15)) beads.push([x, y, r]);
  }
  const heights = new Float32Array(SIZE * SIZE);
  for (const [bx, by, r] of beads) {
    const reach = Math.ceil(r * SIZE) + 1;
    for (let j = -reach; j <= reach; j++) {
      for (let i = -reach; i <= reach; i++) {
        const x = Math.round(bx * SIZE) + i;
        const y = Math.round(by * SIZE) + j;
        const d = Math.hypot(x / SIZE - bx, y / SIZE - by) / r;
        if (d < 1) heights[((y + SIZE) % SIZE) * SIZE + ((x + SIZE) % SIZE)] = Math.sqrt(1 - d * d) * Math.min(1, r / 0.02);
      }
    }
  }
  return bake((u, v) => heights[Math.round(v * SIZE) * SIZE + Math.round(u * SIZE)], 2.2);
}

const made = new Map<() => DataTexture, DataTexture>();
const once = (make: () => DataTexture) => () => {
  let texture = made.get(make);
  if (!texture) made.set(make, (texture = make()));
  return texture;
};

/** Made on first use, then shared by every scene. */
export const maps = { skin: once(skinMap), cloth: once(clothMap), brushed: once(brushedMap), drops: once(dropsMap) };

export const reliefVertex = /* glsl */ `
  varying vec3 vSpot, vFacing;
`;

/** Reads a map from three sides and blends them, so nothing needs UVs. */
export const reliefFragment = /* glsl */ `
  varying vec3 vSpot, vFacing;
  uniform mat3 normalMatrix;
  /** xyz: slope in object space. w: height. */
  vec4 relief(sampler2D map, vec3 p, vec3 facing) {
    vec3 w = pow(abs(facing), vec3(4.0));
    w /= w.x + w.y + w.z + 1e-5;
    vec4 a = texture2D(map, p.zy), b = texture2D(map, p.xz), c = texture2D(map, p.xy);
    vec2 sa = a.xy * 2.008 - 1.008, sb = b.xy * 2.008 - 1.008, sc = c.xy * 2.008 - 1.008;
    return vec4(
      w.x * vec3(0.0, sa.y, sa.x) + w.y * vec3(sb.x, 0.0, sb.y) + w.z * vec3(sc.xy, 0.0),
      dot(w, vec3(a.z, b.z, c.z)));
  }
  vec3 tilt(vec3 n, vec3 slope) {
    vec3 s = normalMatrix * slope;
    s *= length(slope) / max(length(s), 1e-5);
    return normalize(n - (s - n * dot(s, n)));
  }
`;

interface Detail {
  map: keyof typeof maps;
  /** Repeats per unit. */
  scale: number;
  bump: number;
  /** How much the map varies the roughness. */
  rough: number;
  /** Water beads standing on the surface, 0 to 1. */
  wet?: number;
}

/** Gives a plain material a fine surface and, if asked, water on top. */
export function detail<M extends MeshStandardMaterial>(material: M, { map, scale, bump, rough, wet = 0 }: Detail): M {
  const f = (value: number) => value.toFixed(3);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uDetail = { value: maps[map]() };
    shader.uniforms.uDrops = { value: maps.drops() };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${reliefVertex}`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSpot = position;\nvFacing = normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform sampler2D uDetail, uDrops;\n${reliefFragment}`)
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        vec4 grain = relief(uDetail, vSpot * ${f(scale)}, normalize(vFacing));
        vec4 beads = relief(uDrops, vSpot * 1.9, normalize(vFacing)) * ${f(wet)};
        float water = smoothstep(0.02, 0.2, beads.w);
        roughnessFactor = clamp(roughnessFactor + (grain.w - 0.5) * ${f(rough)}, 0.04, 1.0);
        roughnessFactor = mix(roughnessFactor, 0.05, water);`
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        normal = tilt(normal, grain.xyz * ${f(bump)} * (1.0 - water) + beads.xyz * 0.8);`
      )
      .replace(
        '#include <clearcoat_normal_fragment_maps>',
        `#ifdef USE_CLEARCOAT
          clearcoatNormal = tilt(clearcoatNormal, beads.xyz);
        #endif`
      );
  };
  material.customProgramCacheKey = () => [map, scale, bump, rough, wet].join();
  return material;
}

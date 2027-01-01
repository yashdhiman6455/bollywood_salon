/*
 * Long hair. Each strand runs over the skull from its root, clears the face at
 * the parting, then falls straight down to a hem, or winds into a bun.
 */
export interface LongCut {
  /** Height the ends reach. The chin is at -0.95, the shoulders at -1.5. */
  hem: number;
  /** Uneven ends, in head units. */
  layer: number;
  wave: number;
  volume: number;
  /** Where the hair is parted, -1 to 1. */
  part: number;
  /** A fringe over the forehead. */
  bang: number;
  /** Gathered into a bun at the crown. */
  bun: number;
  mess: number;
  gloss: number;
}

const base: LongCut = { hem: -1.9, layer: 0.3, wave: 0.1, volume: 0.6, part: 0.2, bang: 0, bun: 0, mess: 0.25, gloss: 0.8 };

export const LONG_CUTS = {
  natural: { ...base, hem: -1.8, layer: 0.75, wave: 0.45, volume: 0.75, part: 0.05, mess: 1, gloss: 0.25 },
  waves: { ...base, hem: -1.6, wave: 1, volume: 1, layer: 0.35 },
  lob: { ...base, hem: -1.16, layer: 0.05, wave: 0.06, volume: 0.5, part: 0.25, mess: 0.08, gloss: 1 },
  bob: { ...base, hem: -0.72, layer: 0.04, wave: 0.04, volume: 0.62, part: 0, mess: 0.08, gloss: 1 },
  curls: { ...base, hem: -1.05, layer: 0.5, wave: 2, volume: 1.7, part: 0.1, mess: 0.7, gloss: 0.6 },
  bun: { ...base, hem: -1.2, bun: 1, volume: 0.3, part: 0, mess: 0.08, gloss: 0.9 }
} satisfies Record<string, LongCut>;

export const longHairVertex = /* glsl */ `
  attribute vec3 aRoot, aNormal, aKind;
  attribute vec4 aSeed;
  uniform float uHem, uLayer, uWave, uVolume, uPart, uBang, uBun, uMess;
  uniform float uTime, uWind, uWidth, uGrow;
  uniform vec2 uPointer;
  varying vec3 vTangent, vView, vNormalV;
  varying float vAlong, vTone, vShade, vBeard;

  const float TAU = 6.2831853;
  const float R = 0.84;
  const vec3 SKULL = vec3(0.0, 0.38, -0.1);
  const vec3 SKULL_R = vec3(0.735, 0.835, 0.905);
  const vec3 CHEST = vec3(0.0, -2.18, -0.16);
  const vec3 CHEST_R = vec3(1.38, 0.72, 0.8);
  const vec3 KNOT = vec3(0.0, 1.2, -0.62);

  vec3 skullPoint(float polar, float around, float rest) {
    return SKULL + SKULL_R * rest * vec3(sin(polar) * sin(around), cos(polar), sin(polar) * cos(around));
  }

  vec3 loose(float s, vec3 q) {
    float polar = acos(clamp(q.y, -1.0, 1.0));
    float from = atan(q.x, q.z);
    float side = q.x - uPart * 0.3 * smoothstep(-0.3, 0.4, q.z) >= 0.0 ? 1.0 : -1.0;
    // Hair that starts over the face is combed round to the temple.
    float to = side * max(abs(from), 1.12 + 0.3 * aSeed.x);
    float fringe = uBang * smoothstep(0.85, 0.6, abs(from)) * step(0.35, polar);
    to = mix(to, from * 1.08, fringe);
    float edge = mix(1.62, 1.5, fringe);
    float arc = R * max(0.02, edge - polar);
    float ends = uHem + uLayer * (aSeed.y - 0.25) + 0.05 * (aSeed.w - 0.5);
    float fall = max(0.0, SKULL.y + SKULL_R.y * cos(edge) - ends) * (1.0 - fringe);
    float d = s * (arc + fall) * uGrow;
    float along = min(1.0, d / arc);
    float drop = max(0.0, d - arc);

    float around = mix(from, to, smoothstep(0.0, 0.8, along));
    float lock = floor(around * 9.0 + aSeed.x * 1.5);
    float rest = 1.012 + (0.06 + 0.16 * aSeed.z) * uVolume * smoothstep(0.0, 0.35, d);
    vec3 p = skullPoint(mix(polar, edge, along), around, rest);
    vec3 outward = vec3(sin(around), 0.0, cos(around));
    vec3 across = vec3(cos(around), 0.0, -sin(around));
    p.y -= drop;

    // Falls in towards the neck, and out again over the shoulders.
    float tuck = smoothstep(0.0, 1.0, drop) * (0.14 - 0.05 * uVolume);
    p -= outward * tuck;
    float pitch = mix(5.2, 12.0, smoothstep(1.0, 2.0, uWave));
    float phase = d * pitch + lock * 0.7 + aSeed.y * 0.4;
    float swing = min(uWave, 1.3) * 0.15 * smoothstep(0.1, 0.9, d) * (1.0 - fringe);
    p += (across * sin(phase) + outward * (cos(phase) * 0.8 + 0.5)) * swing;
    p += (aSeed.ywz - 0.5) * uMess * 0.2 * smoothstep(0.2, 1.6, d);
    p.x += drop * (uWind * 0.03 * sin(uTime * 1.1 + around * 2.0 + p.y * 1.4) - uPointer.x * 0.05);

    vec3 c = (p - CHEST) / CHEST_R;
    float out1 = length(c);
    float over = 1.03 + 0.07 * aSeed.z;
    if (out1 < over) p = CHEST + c / out1 * over * CHEST_R;
    return p;
  }

  vec3 knotted(float s, vec3 q) {
    vec3 crown = normalize((KNOT - SKULL) / SKULL_R);
    float u = s * 2.0 * uGrow;
    vec3 way = normalize(mix(q, crown, smoothstep(0.0, 1.0, min(1.0, u))) + 0.0001);
    vec3 p = SKULL + SKULL_R * (1.012 + 0.05 * aSeed.z) * way;
    // Every strand circles the knot on its own great circle.
    vec3 axis = normalize(vec3(aSeed.x - 0.5, 0.9 * (aSeed.y - 0.5), aSeed.w - 0.5) + vec3(0.0, 0.35, 0.25));
    vec3 e1 = normalize(cross(axis, vec3(0.3, 0.1, 1.0)));
    vec3 e2 = cross(axis, e1);
    float turn = (u - 1.0) * 4.4 + aSeed.z * TAU;
    vec3 ball = KNOT + (0.29 + 0.07 * aSeed.y) * (e1 * cos(turn) + e2 * sin(turn));
    return mix(p, ball, smoothstep(0.9, 1.2, u));
  }

  vec3 strand(float s, vec3 q) {
    vec3 p = vec3(0.0);
    if (uBun < 0.999) p += loose(s, q) * (1.0 - uBun);
    if (uBun > 0.001) p += knotted(s, q) * uBun;
    return p;
  }

  vec3 browStrand(float s) {
    vec3 flow = vec3(sign(aRoot.x), 0.35 - abs(aRoot.x) * 1.1, 0.0);
    return aRoot + aNormal * 0.012 * s + flow * 0.085 * s * uGrow;
  }

  void main() {
    float brow = step(1.5, aKind.x);
    vec3 q = normalize((aRoot - SKULL) / SKULL_R);
    float s = position.y;
    vec3 pos = brow > 0.5 ? browStrand(s) : strand(s, q);
    vec3 ahead = brow > 0.5 ? browStrand(s + 0.03) : strand(s + 0.025, q);
    vec4 view = modelViewMatrix * vec4(pos, 1.0);
    vec3 t = normalize((modelViewMatrix * vec4(ahead - pos + vec3(0.0, -0.00001, 0.0), 0.0)).xyz);
    vec3 eye = normalize(-view.xyz);
    float width = uWidth * mix(1.5, 0.75, brow) * (1.0 - 0.7 * s * s * s) * step(0.01, uGrow);
    view.xyz += normalize(cross(t, eye)) * position.x * width;

    vec3 n = (pos - SKULL) / SKULL_R;
    n.y = max(n.y, -0.15);
    n = normalize(mix(n, normalize(pos - KNOT + 0.0001), uBun * step(0.55, s)));
    if (brow > 0.5) n = aNormal;
    vTangent = t;
    vView = eye;
    vNormalV = normalize((modelViewMatrix * vec4(n, 0.0)).xyz);
    vAlong = s;
    vTone = aSeed.w;
    // Strands near the scalp sit in the shade of those above.
    vShade = mix(1.0, 0.55 + 0.45 * smoothstep(0.0, 1.0, aSeed.z), 1.0 - brow) * mix(0.75, 1.0, smoothstep(0.0, 0.2, s));
    vBeard = brow;
    gl_Position = projectionMatrix * view;
  }
`;

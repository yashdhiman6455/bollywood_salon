import { BufferGeometry, Color, Float32BufferAttribute, NormalBlending, Points, ShaderMaterial } from 'three';

const dustVertex = /* glsl */ `
  attribute vec3 aHome;
  attribute vec4 aSeed;
  uniform float uTime, uForm, uFade;
  varying float vAlpha;
  const float TAU = 6.2831853;

  void main() {
    float t = clamp(uForm * 1.7 - aSeed.x * 0.7, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 away = aHome + 0.16 * vec3(
      sin(uTime * 0.23 + aSeed.y * TAU), cos(uTime * 0.19 + aSeed.z * TAU), sin(uTime * 0.17 + aSeed.w * TAU));
    // Swirl in around the head instead of flying straight at it.
    float spin = (1.0 - t) * 2.2;
    away.xz = mat2(cos(spin), -sin(spin), sin(spin), cos(spin)) * away.xz;
    // A few grains never settle; they stay in the air.
    float loose = step(0.95, aSeed.z);
    vec4 view = modelViewMatrix * vec4(mix(away, position, t * (1.0 - loose)), 1.0);
    vAlpha = mix(1.0 - uFade, 0.55 + 0.45 * sin(uTime + aSeed.y * TAU), loose);
    gl_PointSize = 2.4 * (0.6 + aSeed.w) * 7.0 / -view.z;
    gl_Position = projectionMatrix * view;
  }
`;

const dustFragment = /* glsl */ `
  uniform vec3 uDust;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5 || vAlpha < 0.01) discard;
    gl_FragColor = vec4(uDust, vAlpha * smoothstep(0.5, 0.15, d));
    #include <colorspace_fragment>
  }
`;

/** Loose points that gather on the surface of `target`. */
export function createDust(count: number, target: BufferGeometry) {
  const from = target.getAttribute('position');
  const position = new Float32Array(count * 3);
  const home = new Float32Array(count * 3);
  const seed = Float32Array.from({ length: count * 4 }, Math.random);
  for (let i = 0; i < count; i++) {
    const k = Math.floor(Math.random() * from.count);
    position.set([from.getX(k), from.getY(k), from.getZ(k)], i * 3);
    const r = 1 + 3.2 * Math.cbrt(Math.random());
    const a = Math.random() * Math.PI * 2;
    const y = Math.random() * 2 - 1;
    const flat = Math.sqrt(1 - y * y);
    home.set([Math.cos(a) * flat * r * 1.3, y * r, Math.sin(a) * flat * r * 0.7], i * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(position, 3));
  geometry.setAttribute('aHome', new Float32BufferAttribute(home, 3));
  geometry.setAttribute('aSeed', new Float32BufferAttribute(seed, 4));
  const uniforms = { uTime: { value: 0 }, uForm: { value: 0 }, uFade: { value: 0 }, uDust: { value: new Color('#dfe9e7').multiplyScalar(1.5) } };
  const material = new ShaderMaterial({ vertexShader: dustVertex, fragmentShader: dustFragment, uniforms, transparent: true, depthWrite: false });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  return {
    points,
    uniforms,
    dispose: () => {
      geometry.dispose();
      material.dispose();
    }
  };
}

const offcutVertex = /* glsl */ `
  attribute vec4 aSeed;
  uniform float uFall, uSize;
  varying float vTurn;
  void main() {
    // Each tuft lets go at its own moment, then drops under gravity.
    float t = clamp(uFall * 1.9 - aSeed.x * 0.9, 0.0, 1.0);
    vec3 pos = position + vec3((aSeed.y - 0.5) * 0.9, 0.0, (aSeed.z - 0.2) * 0.8) * t;
    pos.y -= t * t * 4.2;
    vec4 view = modelViewMatrix * vec4(pos, 1.0);
    vTurn = aSeed.w * 6.283 + t * 9.0 * (aSeed.y - 0.5);
    gl_PointSize = (t <= 0.0 || t >= 1.0) ? 0.0 : (26.0 + 26.0 * aSeed.z) * uSize * 7.0 / -view.z;
    gl_Position = projectionMatrix * view;
  }
`;

const offcutFragment = /* glsl */ `
  uniform vec3 uHair;
  varying float vTurn;
  void main() {
    // A short curved snip of hair drawn inside each point.
    vec2 p = gl_PointCoord - 0.5;
    p = mat2(cos(vTurn), -sin(vTurn), sin(vTurn), cos(vTurn)) * p;
    float arc = abs(length(p - vec2(0.0, 0.5)) - 0.5);
    if (arc > 0.022 || abs(p.x) > 0.34) discard;
    gl_FragColor = vec4(uHair, 1.0);
    #include <colorspace_fragment>
  }
`;

/** Snips of hair that fall as the clippers pass. */
export function createOffcuts(size: number) {
  const count = 170;
  const position = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    position.set([Math.sin(a) * 0.95, -0.3 + Math.random() * 1.2, Math.cos(a) * 1.0], i * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(position, 3));
  geometry.setAttribute('aSeed', new Float32BufferAttribute(Float32Array.from({ length: count * 4 }, Math.random), 4));
  const uniforms = { uFall: { value: 0 }, uSize: { value: size }, uHair: { value: new Color() } };
  const material = new ShaderMaterial({ vertexShader: offcutVertex, fragmentShader: offcutFragment, uniforms, blending: NormalBlending });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  return {
    points,
    update: (amount: number, hair: Color) => {
      points.visible = amount > 0 && amount < 1;
      uniforms.uFall.value = amount;
      uniforms.uHair.value.copy(hair);
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
    }
  };
}

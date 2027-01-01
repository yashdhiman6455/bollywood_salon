import { BufferGeometry, Color, Float32BufferAttribute, Points, ShaderMaterial } from 'three';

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

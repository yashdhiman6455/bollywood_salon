import {
  Color,
  DepthTexture,
  HalfFloatType,
  Matrix4,
  NoBlending,
  ShaderMaterial,
  UnsignedByteType,
  UnsignedIntType,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderTarget,
  type PerspectiveCamera,
  type Scene,
  type WebGLRenderer
} from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { maps } from './surfaces';

/*
 * The camera side of the picture: drifting lit mist, glow around anything
 * bright, and the colour grade. The page shows through wherever the scene is
 * empty, so every step here keeps the canvas transparent.
 */

const quadVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fogFragment = /* glsl */ `
  #include <packing>
  varying vec2 vUv;
  uniform sampler2D tDepth, tNoise;
  uniform mat4 uUnproject;
  uniform vec3 uEye, uForward, uAir, uLamp, uAim;
  uniform vec4 uBodies[2];
  uniform vec2 uClip, uEdge;
  uniform float uTime, uDensity, uBeam;

  // How much lamp light gets past the heads to this point.
  float lit(vec3 p) {
    vec3 to = uLamp - p;
    float reach = length(to);
    to /= reach;
    float light = smoothstep(0.86, 0.97, dot(-to, normalize(uAim - uLamp)));
    for (int i = 0; i < 2; i++) {
      vec3 c = uBodies[i].xyz - p;
      float along = dot(c, to);
      float miss = length(c - to * along) / max(uBodies[i].w, 0.001);
      if (along > 0.0) light *= mix(1.0, smoothstep(0.7, 1.25, miss), step(0.001, uBodies[i].w));
    }
    return light;
  }

  void main() {
    vec4 far = uUnproject * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
    vec3 ray = normalize(far.xyz / far.w - uEye);
    float depth = -perspectiveDepthToViewZ(texture2D(tDepth, vUv).x, uClip.x, uClip.y) / dot(ray, uForward);
    float near = 5.9, end = min(11.5, depth);
    float stride = max(0.0, end - near) / float(STEPS);
    float shift = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    float through = 1.0, glow = 0.0;
    for (int i = 0; i < STEPS; i++) {
      vec3 p = uEye + ray * (near + stride * (float(i) + shift));
      float mist = texture2D(tNoise, p.xy * 0.13 + vec2(uTime * 0.012, p.z * 0.07)).a
                 * texture2D(tNoise, p.zy * 0.21 - vec2(uTime * 0.016, p.x * 0.05)).a * 4.0;
      float low = 0.55 + 0.75 * smoothstep(0.8, -2.0, p.y);
      float d = uDensity * smoothstep(0.35, 1.7, mist) * low * stride;
      float keep = exp(-d);
      glow += through * (1.0 - keep) * (0.5 + uBeam * lit(p));
      through *= keep;
    }
    // Thins out at the edges, so the canvas has no visible border.
    float border = smoothstep(0.0, uEdge.y, 1.0 - vUv.y) * smoothstep(0.0, uEdge.x, min(vUv.x, 1.0 - vUv.x));
    gl_FragColor = vec4(uAir * glow, 1.0 - through) * border;
  }
`;

const shrinkFragment = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tFrom;
  uniform vec2 uTexel;
  uniform float uBright;
  vec3 tap(vec2 uv) {
    vec3 c = min(texture2D(tFrom, uv).rgb, vec3(5.0));
    float peak = max(c.r, max(c.g, c.b));
    return c * mix(1.0, smoothstep(1.0, 2.4, peak), uBright);
  }
  void main() {
    vec3 c = tap(vUv) * 4.0;
    c += tap(vUv + uTexel) + tap(vUv - uTexel) + tap(vUv + uTexel * vec2(1, -1)) + tap(vUv + uTexel * vec2(-1, 1));
    gl_FragColor = vec4(c / 8.0, 1.0);
  }
`;

const growFragment = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tFrom, tSame;
  uniform vec2 uTexel;
  void main() {
    vec3 c = vec3(0.0);
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) {
      float w = (x == 0 ? 2.0 : 1.0) * (y == 0 ? 2.0 : 1.0);
      c += texture2D(tFrom, vUv + uTexel * vec2(x, y)).rgb * w;
    }
    gl_FragColor = vec4(c / 16.0 * 0.8 + texture2D(tSame, vUv).rgb, 1.0);
  }
`;

const gradeFragment = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tScene, tFog, tGlow;
  uniform vec2 uFogTexel;
  uniform vec3 uBack, uShade, uLight;
  uniform float uGlow, uTime;

  vec3 grade(vec3 c) {
    c = max(c, 0.0);
    // Contrast around mid grey, cool shadows, warm highlights.
    c = 0.18 * pow(c / 0.18, vec3(1.07));
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c *= mix(uShade, uLight, smoothstep(0.01, 0.5, l));
    c = max(mix(vec3(l), c, 1.02), 0.0);
    // Highlights roll off like film instead of clipping.
    return mix(c, 0.72 + 0.28 * (1.0 - exp(-(c - 0.72) / 0.28)), step(0.72, c));
  }

  void main() {
    vec4 s = texture2D(tScene, vUv);
    vec4 fog = texture2D(tFog, vUv) * 2.0;
    for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2)
      fog += texture2D(tFog, vUv + uFogTexel * vec2(x, y) * 1.5) * 1.5;
    fog /= 8.0;
    vec3 glow = texture2D(tGlow, vUv).rgb * uGlow;

    float a = s.a * (1.0 - fog.a) + fog.a;
    vec3 c = (s.rgb * (1.0 - fog.a) + fog.rgb) / max(a, 1e-4);
    vec3 solid = linearToOutputTexel(vec4(grade(c + glow), 1.0)).rgb;
    // Over the bare page, glow adds only what it would add to that colour.
    vec3 spill = linearToOutputTexel(vec4(min(uBack + glow, 1.0), 1.0)).rgb - linearToOutputTexel(vec4(uBack, 1.0)).rgb;
    vec3 rgb = solid * a + spill * (1.0 - a);
    a = max(a, max(rgb.r, max(rgb.g, rgb.b)) * step(0.002, max(spill.r, max(spill.g, spill.b))));
    float noise = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    gl_FragColor = vec4(rgb + noise * 0.018 * a, a);
  }
`;

export type Finish = ReturnType<typeof createFinish>;

export function createFinish(renderer: WebGLRenderer, camera: PerspectiveCamera) {
  const type = renderer.extensions.has('EXT_color_buffer_float') ? HalfFloatType : UnsignedByteType;
  const plain = { depthBuffer: false, type };
  const shot = new WebGLRenderTarget(1, 1, { samples: 4, type, depthTexture: new DepthTexture(1, 1, UnsignedIntType) });
  const mist = new WebGLRenderTarget(1, 1, plain);
  const levels = 5;
  const down = Array.from({ length: levels }, () => new WebGLRenderTarget(1, 1, plain));
  const up = Array.from({ length: levels - 1 }, () => new WebGLRenderTarget(1, 1, plain));
  const size = new Vector2();

  const pass = (fragmentShader: string, uniforms: ShaderMaterial['uniforms'], defines = {}) =>
    new ShaderMaterial({ vertexShader: quadVertex, fragmentShader, uniforms, defines, depthTest: false, depthWrite: false, blending: NoBlending });
  const fog = pass(
    fogFragment,
    {
      tDepth: { value: shot.depthTexture }, tNoise: { value: maps.skin() }, uUnproject: { value: new Matrix4() },
      uEye: { value: new Vector3() }, uForward: { value: new Vector3() }, uAir: { value: new Color('#7cc4c0') },
      uLamp: { value: new Vector3(-3.4, 4.6, 1.2) }, uAim: { value: new Vector3(0.6, -1, 0) },
      uBodies: { value: [new Vector4(), new Vector4()] }, uClip: { value: new Vector2() }, uEdge: { value: new Vector2(0.0001, 0.0001) },
      uTime: { value: 0 }, uDensity: { value: 0.1 }, uBeam: { value: 1.6 }
    },
    { STEPS: 16 }
  );
  const shrink = pass(shrinkFragment, { tFrom: { value: null }, uTexel: { value: new Vector2() }, uBright: { value: 1 } });
  const grow = pass(growFragment, { tFrom: { value: null }, tSame: { value: null }, uTexel: { value: new Vector2() } });
  const grade = pass(gradeFragment, {
    tScene: { value: shot.texture }, tFog: { value: mist.texture }, tGlow: { value: up[0].texture }, uFogTexel: { value: new Vector2() },
    uBack: { value: new Color('#0b3b41') }, uShade: { value: new Color(0.9, 1.02, 1.07) }, uLight: { value: new Color(1.02, 1, 0.965) },
    uGlow: { value: 0.24 }, uTime: { value: 0 }
  });
  const quad = new FullScreenQuad();
  const run = (material: ShaderMaterial, target: WebGLRenderTarget | null) => {
    quad.material = material;
    renderer.setRenderTarget(target);
    quad.render(renderer);
  };

  return {
    air: fog.uniforms.uAir.value as Color,
    /** The page colour behind the canvas, so glow blends with it. */
    back: grade.uniforms.uBack.value as Color,
    /** Spheres that block the light: x, y, z and radius. */
    bodies: fog.uniforms.uBodies.value as Vector4[],
    density: fog.uniforms.uDensity as { value: number },
    /** Width of the soft border: sides and top, as parts of the picture. */
    edge: fog.uniforms.uEdge.value as Vector2,
    beam: fog.uniforms.uBeam as { value: number },
    glow: grade.uniforms.uGlow as { value: number },
    resize: () => {
      renderer.getDrawingBufferSize(size);
      const part = (by: number): [number, number] => [Math.max(1, Math.ceil(size.x / by)), Math.max(1, Math.ceil(size.y / by))];
      shot.setSize(size.x, size.y);
      mist.setSize(...part(3));
      down.forEach((target, i) => target.setSize(...part(2 ** (i + 1))));
      up.forEach((target, i) => target.setSize(...part(2 ** (i + 1))));
      grade.uniforms.uFogTexel.value.set(1 / mist.width, 1 / mist.height);
    },
    /** Draws the scene between two points across the picture, 0 to 1. */
    draw: (scene: Scene, from = 0, to = 1) => {
      const left = Math.round(shot.width * from);
      const width = Math.round(shot.width * to) - left;
      if (width <= 0) return;
      shot.scissorTest = from > 0 || to < 1;
      shot.scissor.set(left, 0, width, shot.height);
      renderer.setRenderTarget(shot);
      renderer.render(scene, camera);
    },
    develop: (time: number) => {
      const u = fog.uniforms;
      u.uUnproject.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
      u.uEye.value.setFromMatrixPosition(camera.matrixWorld);
      camera.getWorldDirection(u.uForward.value);
      u.uClip.value.set(camera.near, camera.far);
      u.uTime.value = grade.uniforms.uTime.value = time;
      run(fog, mist);
      let from = shot;
      down.forEach((target, i) => {
        shrink.uniforms.tFrom.value = from.texture;
        shrink.uniforms.uTexel.value.set(1 / from.width, 1 / from.height);
        shrink.uniforms.uBright.value = i === 0 ? 1 : 0;
        run(shrink, target);
        from = target;
      });
      for (let i = levels - 2; i >= 0; i--) {
        grow.uniforms.tFrom.value = from.texture;
        grow.uniforms.tSame.value = down[i].texture;
        grow.uniforms.uTexel.value.set(1 / from.width, 1 / from.height);
        run(grow, up[i]);
        from = up[i];
      }
      run(grade, null);
    },
    /** A slower device gets a coarser mist. */
    lighten: (quality: number) => {
      fog.defines.STEPS = quality < 0.6 ? 6 : 10;
      fog.needsUpdate = true;
    },
    dispose: () => {
      shot.depthTexture?.dispose();
      [shot, mist, ...down, ...up].forEach((target) => target.dispose());
      [fog, shrink, grow, grade].forEach((material) => material.dispose());
      quad.dispose();
    }
  };
}

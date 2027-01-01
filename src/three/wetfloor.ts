import { Color, PlaneGeometry, type DataTexture } from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { maps } from './surfaces';

/** A dark wet floor: still puddles mirror the scene, damp patches blur it. */
export function createWetFloor() {
  const floor = new Reflector(new PlaneGeometry(26, 9), {
    color: '#0a2b30',
    textureWidth: 1024,
    textureHeight: 512,
    shader: {
      name: 'WetFloor',
      uniforms: {
        color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null },
        tNoise: { value: null as DataTexture | null }, uTime: { value: 0 }
      },
      vertexShader: /* glsl */ `
        uniform mat4 textureMatrix;
        varying vec4 vMirror;
        varying vec3 vWorld;
        void main() {
          vMirror = textureMatrix * vec4(position, 1.0);
          vec4 world = modelMatrix * vec4(position, 1.0);
          vWorld = world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 color;
        uniform sampler2D tDiffuse, tNoise;
        uniform float uTime;
        varying vec4 vMirror;
        varying vec3 vWorld;
        void main() {
          vec2 ground = vWorld.xz;
          float damp = texture2D(tNoise, ground * 0.16).a;
          float puddle = smoothstep(0.42, 0.56, damp);
          vec2 ripple = vec2(
            texture2D(tNoise, ground * 0.31 + uTime * 0.011).a - texture2D(tNoise, ground * 0.37 - uTime * 0.013).a,
            texture2D(tNoise, ground * 0.43 - uTime * 0.012).a - 0.5);
          vec2 at = vMirror.xy / vMirror.w + ripple * mix(0.05, 0.016, puddle);
          // Reflections smear towards the viewer, more where the floor is only damp.
          float smear = mix(0.05, 0.007, puddle);
          vec4 seen = vec4(0.0);
          for (int i = -3; i <= 3; i++) seen += texture2D(tDiffuse, at + vec2(float(i) * 0.15, float(i)) * smear * 0.33);
          seen /= 7.0;
          vec3 eye = normalize(cameraPosition - vWorld);
          float fresnel = 0.28 + 0.72 * pow(1.0 - max(0.0, eye.y), 4.0);
          float edge = smoothstep(-5.4, -2.6, vWorld.z) * smoothstep(13.0, 6.0, abs(vWorld.x));
          vec3 mirrored = min(seen.rgb, 3.0) * fresnel * mix(0.45, 1.0, puddle);
          float body = 0.55 * edge;
          gl_FragColor = vec4((color * body + mirrored * edge), max(body, seen.a * fresnel * edge));
          #include <colorspace_fragment>
        }
      `
    }
  });
  const material = floor.material as import('three').ShaderMaterial;
  material.uniforms.tNoise.value = maps.grain();
  material.transparent = true;
  material.premultipliedAlpha = true;
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = -1;
  return {
    floor,
    tint: material.uniforms.color.value as Color,
    update: (time: number) => (material.uniforms.uTime.value = time),
    dispose: () => {
      floor.dispose();
      floor.geometry.dispose();
    }
  };
}

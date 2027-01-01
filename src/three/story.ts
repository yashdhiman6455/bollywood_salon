import {
  Color,
  Group,
  LinearMipmapLinearFilter,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  TextureLoader
} from 'three';
import { createDust } from './dust';
import { createFinish } from './finish';
import { createClippers, createDryer, createRazor, createScissors, createToran, disposeTree, lightStudio, shade, steelMaterial } from './props';
import { addSun, isSmall } from './scenes';
import { createStage } from './stage';

const { smoothstep, clamp, lerp } = MathUtils;

const WIDTH = 2.25;
const HEIGHT = 3;

/** Two photos at the top of the page, then one for each service. */
const PHOTOS = ['hero-her', 'hero-him', 'style-her', 'style-him', 'style-colour', 'style-wedding'];

/** Mist and page colour behind each chapter. */
const AIRS = ['#6fc3c0', '#fff3ee', '#ffffff', '#eef8ff', '#8fd6a0'].map((value) => new Color(value));
const BACKS = ['#0b3b41', '#e7c8c1', '#dfe9e7', '#9cc6de', '#1f4f30'].map((value) => new Color(value));
const MIST_DEPTH = [0.1, 0.03, 0.025, 0.03, 0.08];

/** A large print, curved like paper. It bends further as the page moves. */
function createPrint(name: string) {
  const geometry = new PlaneGeometry(WIDTH, HEIGHT, 24, 32);
  const bend = { value: 0 };
  const material = new MeshBasicMaterial({ transparent: true, opacity: 0 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uBend = bend;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uBend;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.z += position.x * position.x * 0.07 - position.y * position.y * uBend;');
  };
  new TextureLoader().load(`photos/${name}.jpg`, (texture) => {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    texture.minFilter = LinearMipmapLinearFilter;
    material.map = texture;
    material.needsUpdate = true;
  });
  const mesh = new Mesh(geometry, material);
  const rig = new Group();
  rig.add(mesh);
  return { rig, mesh, material, geometry, bend };
}

/**
 * Hero and services. `position` is 0 at the hero and 1 to 4 at each service.
 * Dust gathers into the two hero photos once `start` is true.
 */
export function mountStory(canvas: HTMLCanvasElement, position: () => number, start: () => boolean) {
  return createStage(canvas, (parts) => {
    const { scene, camera, renderer } = parts;
    const finish = createFinish(renderer, camera);
    const releaseStudio = lightStudio(scene, renderer);
    addSun(parts);
    const steel = steelMaterial();

    const prints = PHOTOS.map(createPrint);
    prints.forEach((print) => scene.add(print.rig));
    const sheet = new PlaneGeometry(WIDTH, HEIGHT, 90, 120);
    const dusts = [0, 1].map((i) => {
      const dust = createDust(isSmall() ? 4500 : 9000, sheet);
      prints[i].rig.add(dust.points);
      return dust;
    });

    const scissors = createScissors(steel);
    const clippers = createClippers(steel);
    const razor = createRazor(steel);
    const dryer = createDryer(steel);
    const toran = createToran(WIDTH);
    const props = [scissors.group, clippers.group, razor.group, dryer.group];
    props.forEach((prop) => {
      shade(prop);
      scene.add(prop);
    });
    prints[5].rig.add(toran.group);

    let formed = 0;
    let wide = true;
    let half = 3;
    let x = position();
    let speed = 0;

    return {
      finish,
      resize: (aspect) => {
        wide = aspect > 1;
        half = Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z * aspect;
      },
      frame: ({ delta, time, pointer, still }) => {
        const before = x;
        x = still ? position() : lerp(x, position(), 1 - Math.exp(-delta * 7));
        if (delta > 0) speed = lerp(speed, (x - before) / delta, 1 - Math.exp(-delta * 8));
        // Anyone arriving mid-page skips the opening.
        if (still || x > 0.5) formed = 1;
        else if (start()) formed = Math.min(1, formed + delta / 2.6);
        dusts.forEach(({ uniforms, points }) => {
          uniforms.uTime.value = time;
          uniforms.uForm.value = clamp(formed / 0.7, 0, 1);
          uniforms.uFade.value = smoothstep(formed, 0.7, 0.95);
          points.visible = x < 0.9;
        });

        const size = wide ? Math.min(1.16, half * 0.4) : Math.min(0.82, half * 0.72);
        const centre = wide ? Math.min(1.5, half * 0.45) : 0;
        const middle = wide ? -0.12 : 0.52;
        prints.forEach(({ rig, mesh, material, bend }, i) => {
          const hero = i < 2;
          const side = i === 0 ? -1 : 1;
          // Below 0 it is still to come, above 0 it is leaving.
          const at = x - (hero ? 0 : i - 1);
          const enter = hero ? 0 : 1 - smoothstep(at, -0.82, -0.2);
          const leave = smoothstep(at, 0.3, 0.92);
          const float = still ? 0 : Math.sin(time * 0.6 + i * 2.1) * 0.03;
          if (hero) {
            const gap = wide ? Math.min(1.06, half * 0.33) : half * 0.44;
            const scale = wide ? Math.min(0.88, half * 0.275) : Math.min(0.62, half * 0.42);
            rig.scale.setScalar(scale);
            rig.position.set((wide ? 0.24 : 0) + side * (gap + leave * (half + 1.5)), (wide ? -0.5 : 0.32) + side * 0.12 + float + leave * 0.6, side * 0.12);
            rig.rotation.set(0, -side * (0.2 + leave * 0.9), -side * (0.025 + leave * 0.25));
          } else {
            const turn = i % 2 ? 1 : -1;
            // Room above the wedding photo for its garland.
            const low = i === 5 ? 0.14 : 0;
            rig.scale.setScalar(size * (1 - low * 0.7));
            rig.position.set(centre + enter * turn * 0.7, middle - low + float - enter * 5 + leave * 5, -enter * 1.5 - leave * 1.2);
            rig.rotation.set(-enter * 0.7 + leave * 0.6, (wide ? -0.16 : -0.06) + enter * turn * 0.5, enter * turn * 0.16 - leave * turn * 0.1);
          }
          rig.rotation.y += pointer.x * 0.16;
          rig.rotation.x += pointer.y * 0.07;
          bend.value = clamp(speed * 0.05, -0.12, 0.12);
          const shown = hero ? smoothstep(formed, 0.55, 0.95) : 1;
          material.opacity = material.map ? shown : 0;
          // While the dust gathers the print must not hide it.
          material.depthWrite = shown > 0.98;
          mesh.visible = material.opacity > 0;
          rig.visible = enter < 1 && leave < 1;
        });

        const chapter = clamp(x, 0, 3.999);
        const from = Math.floor(chapter);
        const turn = smoothstep(chapter - from, 0.42, 0.62);
        finish.air.copy(AIRS[from]).lerp(AIRS[from + 1], turn);
        finish.back.copy(BACKS[from]).lerp(BACKS[from + 1], turn);
        finish.density.value = lerp(MIST_DEPTH[from], MIST_DEPTH[from + 1], turn);
        const lead = prints[from === 0 && turn < 0.5 ? 0 : Math.round(chapter) + 1].rig;
        const second = prints[1].rig;
        finish.bodies[0].set(lead.position.x, lead.position.y, lead.position.z, 1.2 * lead.scale.x);
        finish.bodies[1].set(second.position.x, second.position.y, second.position.z, second.visible ? 1.2 * second.scale.x : 0);

        // Tools fly in from the edge, work beside the photo, and leave.
        const reach = half + 2;
        const away = (a: number, b: number, c: number, d: number) => 1 - smoothstep(x, a, b) + smoothstep(x, c, d);
        const edge = centre + size * WIDTH * (wide ? 0.5 : 0.4) - (wide ? 0.5 : 0.2);
        const drift = still ? 0 : Math.sin(time * 0.9) * 0.05;
        const toolSize = wide ? 0.72 : 0.5;

        scissors.group.visible = x > 0.4 && x < 1.7;
        const cut = away(0.5, 0.92, 1.25, 1.6);
        scissors.group.position.set(edge + (wide ? -0.05 : 0.12) + cut * reach, middle - (wide ? 0.75 : 1.15) * size + drift, 1);
        scissors.group.rotation.set(0.15 + pointer.y * 0.1, -0.35 + pointer.x * 0.2, -0.5 + cut * 0.8);
        scissors.group.scale.setScalar(toolSize);
        scissors.open(still ? 0.6 : 0.15 + 0.75 * Math.abs(Math.sin(time * 2.4)));

        clippers.group.visible = x > 1.4 && x < 2.7;
        const clip = away(1.5, 1.92, 2.25, 2.6);
        clippers.group.position.set(edge + 0.02 + clip * reach, middle - 0.55 * size - drift, 1);
        clippers.group.rotation.set(-0.1 + pointer.y * 0.1, -0.5 + pointer.x * 0.2, 0.5 - clip * 0.6);
        clippers.group.scale.setScalar(toolSize * 1.15);
        clippers.blade.position.x = still ? 0 : Math.sin(time * 90) * 0.012;
        clippers.power(1);

        razor.group.visible = x > 1.4 && x < 2.7 && wide;
        const shave = away(1.6, 2, 2.22, 2.55);
        razor.group.position.set(centre - size * WIDTH * 0.6 + shave * 0.4, middle + 0.9 * size + shave * 4 + drift, 0.9);
        razor.group.rotation.set(0.15, -0.4 + pointer.x * 0.2, 0.75 + shave);
        razor.group.scale.setScalar(toolSize * 0.85);

        dryer.group.visible = x > 2.4 && x < 3.7;
        const blow = away(2.5, 2.92, 3.25, 3.6);
        dryer.group.position.set(edge + 0.18 + blow * reach, middle - 0.5 * size + drift, 1);
        dryer.group.rotation.set(0.1 + pointer.y * 0.1, 0.35 + pointer.x * 0.2, -0.2 + blow * 0.5);
        dryer.group.scale.setScalar(toolSize * 0.9);
        dryer.heat(1 - clamp(blow, 0, 1));

        toran.update(clamp((x - 3.45) / 0.5, 0, 1));
        camera.position.x = pointer.x * 0.12;
        camera.lookAt(0, 0, 0);
      },
      dispose: () => {
        dusts.forEach((dust) => dust.dispose());
        sheet.dispose();
        prints.forEach(({ geometry, material }) => {
          material.map?.dispose();
          geometry.dispose();
          material.dispose();
        });
        props.forEach(disposeTree);
        disposeTree(toran.group);
        releaseStudio();
      }
    };
  });
}

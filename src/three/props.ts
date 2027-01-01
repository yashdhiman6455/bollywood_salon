import {
  BoxGeometry,
  BufferGeometry,
  CapsuleGeometry,
  CatmullRomCurve3,
  ConeGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PMREMGenerator,
  Scene,
  Shape,
  SphereGeometry,
  SplineCurve,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  type WebGLRenderer
} from 'three';
import { detail } from './surfaces';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/** Soft studio reflections, so the steel reads as metal. */
export function lightStudio(scene: Scene, renderer: WebGLRenderer) {
  const generator = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  // Tall strip lights draw long clean highlights on wet and polished surfaces.
  for (const [x, z, color, power] of [[-4.2, 2.5, '#bfe9f2', 7], [4.4, 1.5, '#ffe6d2', 5], [0.5, -5, '#f0623a', 4]] as const) {
    const strip = new Mesh(new BoxGeometry(0.35, 4.2, 0.35), new MeshBasicMaterial());
    strip.material.color.set(color).multiplyScalar(power);
    strip.position.set(x, 2.6, z);
    room.add(strip);
  }
  const target = generator.fromScene(room, 0.04);
  scene.environment = target.texture;
  room.dispose();
  generator.dispose();
  return () => target.dispose();
}

export const steelMaterial = () =>
  detail(new MeshStandardMaterial({ color: '#b4bcbf', metalness: 1, roughness: 0.17, envMapIntensity: 0.6 }), {
    map: 'brushed', scale: 1.3, bump: 0.05, rough: 0.16, wet: 0.35
  });

/** Something that shines by its own light. Above 1 it also glows on camera. */
const lamp = (color: string) => new MeshStandardMaterial({ color: '#0a0a0a', roughness: 0.4, emissive: color, emissiveIntensity: 2 });

/** Lets every solid part of a model cast and catch shadows. */
export function shade(root: Object3D) {
  root.traverse((node) => {
    if (node instanceof Mesh) node.castShadow = node.receiveShadow = true;
  });
}

/** Barber scissors pointing left, pivot at the origin. */
export function createScissors(steel: MeshStandardMaterial) {
  const blade = new Shape();
  blade.moveTo(0.16, -0.055);
  blade.lineTo(-0.2, -0.07);
  blade.quadraticCurveTo(-0.9, -0.05, -1.25, 0.012);
  blade.lineTo(-0.1, 0.03);
  blade.quadraticCurveTo(0.08, 0.06, 0.16, 0.05);
  const bladeGeometry = new ExtrudeGeometry(blade, {
    depth: 0.022,
    bevelEnabled: true,
    bevelSize: 0.008,
    bevelThickness: 0.008,
    bevelSegments: 3,
    curveSegments: 24
  });
  const shank = new TubeGeometry(
    new CatmullRomCurve3([
      new Vector3(0.1, -0.005, 0.011),
      new Vector3(0.45, 0.02, 0.011),
      new Vector3(0.78, 0.1, 0.011),
      new Vector3(0.95, 0.15, 0.011)
    ]),
    40,
    0.036,
    14
  );
  const ring = new TorusGeometry(0.17, 0.034, 16, 56);

  const half = (flip: 1 | -1) => {
    const arm = new Group();
    const handle = new Mesh(ring, steel);
    handle.position.set(1.1, 0.19, 0.011);
    handle.scale.set(1.12, 0.92, 1);
    arm.add(new Mesh(bladeGeometry, steel), new Mesh(shank, steel), handle);
    arm.scale.y = flip;
    arm.position.z = flip * 0.016;
    return arm;
  };
  const upper = half(1);
  const lower = half(-1);
  const screw = new Mesh(new CylinderGeometry(0.045, 0.045, 0.1, 32), steel);
  screw.rotation.x = Math.PI / 2;
  // Slotted tension screw, washer, finger rest and the rubber stop between the rings.
  const slot = new Mesh(new BoxGeometry(0.062, 0.012, 0.01), plastic('#0c2428'));
  slot.position.z = 0.049;
  slot.rotation.z = 0.6;
  const washer = new Mesh(new TorusGeometry(0.056, 0.011, 12, 40), steel);
  washer.position.z = 0.04;
  const tang = new Mesh(
    new TubeGeometry(new CatmullRomCurve3([new Vector3(1.25, 0.24, 0.011), new Vector3(1.38, 0.27, 0.011), new Vector3(1.47, 0.2, 0.011), new Vector3(1.5, 0.09, 0.011)]), 24, 0.024, 12),
    steel
  );
  const tip = new Mesh(new SphereGeometry(0.03, 16, 12), steel);
  tip.position.set(1.5, 0.09, 0.011);
  upper.add(tang, tip);
  const stop = new Mesh(new CapsuleGeometry(0.03, 0.03, 8, 16), plastic('#f0623a'));
  stop.position.set(0.93, 0.09, 0.011);
  lower.add(stop);
  const group = new Group();
  group.add(upper, lower, screw, slot, washer);
  return {
    group,
    /** 0 is shut, 1 is wide open. */
    open: (amount: number) => {
      upper.rotation.z = -amount * 0.3;
      lower.rotation.z = amount * 0.3;
    }
  };
}

const plastic = (color: string, roughness = 0.35) =>
  detail(new MeshPhysicalMaterial({ color, roughness, metalness: 0, clearcoat: 0.85, clearcoatRoughness: 0.1, envMapIntensity: 0.8 }), {
    map: 'skin', scale: 2.2, bump: 0.07, rough: 0.2, wet: 1
  });

const turned = (profile: [number, number][], material: MeshStandardMaterial, smooth = false) => {
  const points = profile.map(([r, y]) => new Vector2(r, y));
  return new Mesh(new LatheGeometry(smooth ? new SplineCurve(points).getPoints(70) : points, 56), material);
};

/** Hair dryer facing left. */
export function createDryer(steel: MeshStandardMaterial) {
  const shell = plastic('#e9562f');
  const dark = plastic('#0c2428', 0.5);
  const barrel = turned(
    [[0.0, -0.62], [0.2, -0.62], [0.33, -0.56], [0.39, -0.4], [0.4, -0.15], [0.35, 0.15], [0.27, 0.42], [0.25, 0.62], [0.22, 0.62], [0.22, 0.3]],
    shell,
    true
  );
  const nozzle = turned([[0.262, 0.52], [0.262, 0.68], [0.2, 0.95], [0.17, 0.95], [0.2, 0.68]], dark);
  nozzle.scale.z = 0.62;
  const collar = turned([[0.268, 0.5], [0.28, 0.52], [0.28, 0.57], [0.268, 0.59]], steel);
  const body = new Group();
  body.add(barrel, nozzle, collar);
  for (const r of [0.09, 0.15, 0.21]) {
    const grille = new Mesh(new TorusGeometry(r, 0.012, 8, 48), dark);
    grille.rotation.x = Math.PI / 2;
    grille.position.y = -0.625;
    body.add(grille);
  }
  body.rotation.z = Math.PI / 2;
  // The heating coil deep in the nozzle, cooling fins and a seam round the barrel.
  const coil = lamp('#ff5a1f');
  for (const [r, y] of [[0.15, 0.9], [0.1, 0.86], [0.05, 0.84]]) {
    const turn = new Mesh(new TorusGeometry(r, 0.013, 10, 48), coil);
    turn.rotation.x = Math.PI / 2;
    turn.scale.y = 0.62;
    turn.position.y = y;
    body.add(turn);
  }
  for (let i = 0; i < 5; i++) {
    const fin = new Mesh(new TorusGeometry(0.386 - Math.abs(i - 2) * 0.004, 0.009, 8, 64), dark);
    fin.rotation.x = Math.PI / 2;
    fin.position.y = -0.38 + i * 0.055;
    body.add(fin);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const spoke = new Mesh(new BoxGeometry(0.2, 0.012, 0.014), dark);
    spoke.position.set(Math.cos(a) * 0.12, -0.622, Math.sin(a) * 0.12);
    spoke.rotation.y = -a;
    body.add(spoke);
  }
  const handle = new Mesh(new CapsuleGeometry(0.135, 0.72, 20, 48), shell);
  handle.scale.z = 0.8;
  handle.position.set(0.2, -0.68, 0);
  handle.rotation.z = 0.2;
  const button = new Mesh(new CapsuleGeometry(0.035, 0.12, 6, 16), dark);
  button.position.set(0.06, -0.56, 0);
  button.rotation.z = 0.2;
  const cable = new Mesh(
    new TubeGeometry(
      new CatmullRomCurve3([
        new Vector3(0.3, -1.1, 0), new Vector3(0.34, -1.35, 0.02), new Vector3(0.6, -1.45, -0.1), new Vector3(0.85, -1.15, -0.2), new Vector3(0.7, -0.85, -0.3), new Vector3(0.5, -1.1, -0.35), new Vector3(0.75, -1.5, -0.4)
      ]), 120, 0.03, 10),
    dark
  );
  const group = new Group();
  const light = new Mesh(new SphereGeometry(0.018, 12, 10), lamp('#8fe6ff'));
  light.position.set(0.085, -0.43, 0.06);
  group.add(body, handle, button, cable, light);
  for (let i = 0; i < 6; i++) {
    const rib = new Mesh(new TorusGeometry(0.135, 0.008, 8, 40), dark);
    rib.rotation.set(Math.PI / 2, 0.2, 0);
    rib.scale.y = 0.8;
    rib.position.set(0.255 + i * 0.0085, -0.82 - i * 0.042, 0);
    group.add(rib);
  }
  return {
    group,
    /** 0 is off, 1 is red hot. */
    heat: (amount: number) => (coil.emissiveIntensity = 1.2 + amount * 7)
  };
}

/** Hair clippers standing upright, blade at the top. */
export function createClippers(steel: MeshStandardMaterial) {
  const shell = plastic('#0c2428', 0.32);
  const trim = plastic('#f0623a');
  const group = new Group();
  const body = new Mesh(new CapsuleGeometry(0.2, 0.95, 14, 40), shell);
  body.scale.z = 0.72;
  const band = new Mesh(new CylinderGeometry(0.204, 0.204, 0.05, 48), trim);
  band.scale.z = 0.73;
  band.position.y = 0.28;
  const slider = new Mesh(new CapsuleGeometry(0.035, 0.12, 8, 20), trim);
  slider.position.set(0, -0.02, 0.145);
  const neck = new Mesh(new BoxGeometry(0.34, 0.16, 0.16), steel);
  neck.position.y = 0.66;
  // Status ring, grip ribs, blade lever, screws and a hanging loop.
  const ring = lamp('#7fe3ff');
  const halo = new Mesh(new TorusGeometry(0.203, 0.009, 10, 64), ring);
  halo.rotation.x = Math.PI / 2;
  halo.scale.y = 0.73;
  halo.position.y = 0.225;
  group.add(halo);
  for (let i = 0; i < 8; i++) {
    const rib = new Mesh(new TorusGeometry(0.2, 0.008, 8, 56), shell);
    rib.rotation.x = Math.PI / 2;
    rib.scale.y = 0.73;
    rib.position.y = -0.2 - i * 0.045;
    group.add(rib);
  }
  const lever = new Mesh(new CapsuleGeometry(0.02, 0.2, 8, 16), steel);
  lever.position.set(0.205, 0.46, 0.02);
  lever.rotation.z = 0.12;
  for (const x of [-0.11, 0.11]) {
    const screw = new Mesh(new CylinderGeometry(0.022, 0.022, 0.02, 20), steel);
    screw.rotation.x = Math.PI / 2;
    screw.position.set(x, 0.66, 0.085);
    const slot = new Mesh(new BoxGeometry(0.032, 0.007, 0.006), shell);
    slot.position.set(x, 0.66, 0.096);
    slot.rotation.z = x * 6;
    group.add(screw, slot);
  }
  const loop = new Mesh(new TorusGeometry(0.045, 0.011, 10, 32), steel);
  loop.position.y = -0.71;
  group.add(lever, loop);
  const blade = new Group();
  const plate = new Mesh(new BoxGeometry(0.4, 0.1, 0.05), steel);
  blade.add(plate);
  const tooth = new ConeGeometry(0.0095, 0.08, 6);
  for (let i = 0; i < 17; i++) {
    const mesh = new Mesh(tooth, steel);
    mesh.position.set(-0.184 + i * 0.023, 0.085, 0);
    blade.add(mesh);
  }
  const guard = plate.clone();
  guard.scale.set(1.04, 1, 0.6);
  guard.position.set(0, 0.755, 0.045);
  blade.position.set(0, 0.77, 0.005);
  group.add(body, band, slider, neck, blade, guard);
  return { group, blade, /** 0 is standby, 1 is running. */ power: (amount: number) => (ring.emissiveIntensity = 1.6 + amount * 5) };
}

/** Open straight razor: blade up, handle down. */
export function createRazor(steel: MeshStandardMaterial) {
  const outline = new Shape();
  outline.moveTo(-0.02, 0);
  outline.lineTo(-0.03, 0.18);
  outline.quadraticCurveTo(-0.17, 0.2, -0.17, 0.3);
  outline.lineTo(-0.17, 1.02);
  outline.quadraticCurveTo(-0.15, 1.1, -0.02, 1.08);
  outline.quadraticCurveTo(0.06, 1.06, 0.05, 0.95);
  outline.lineTo(0.05, 0.1);
  outline.lineTo(0.04, 0);
  const blade = new Mesh(
    new ExtrudeGeometry(outline, { depth: 0.014, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 3, curveSegments: 16 }),
    steel
  );
  const handle = new Mesh(
    new TubeGeometry(
      new CatmullRomCurve3([new Vector3(0, 0.04, 0), new Vector3(0.14, -0.35, 0), new Vector3(0.2, -0.75, 0), new Vector3(0.1, -1.12, 0)]),
      50, 0.062, 16),
    plastic('#f0623a', 0.28)
  );
  handle.scale.z = 0.75;
  const pin = new Mesh(new CylinderGeometry(0.028, 0.028, 0.14, 20), steel);
  pin.rotation.x = Math.PI / 2;
  pin.position.set(0.01, 0.03, 0);
  const edge = new Group();
  edge.add(blade);
  // A hollow-ground face, and brass pins through the handle.
  const hollow = new Mesh(new CapsuleGeometry(0.03, 0.66, 8, 20), steel);
  hollow.scale.z = 0.35;
  hollow.position.set(0.012, 0.62, 0.016);
  edge.add(hollow);
  const brass = new MeshStandardMaterial({ color: '#d9a441', metalness: 1, roughness: 0.25 });
  const pins = [[0.14, -0.35], [0.2, -0.75], [0.12, -1.08]].map(([x, y]) => {
    const rivet = new Mesh(new SphereGeometry(0.022, 16, 10), brass);
    rivet.scale.z = 0.5;
    rivet.position.set(x, y, 0.047);
    return rivet;
  });
  const group = new Group();
  group.add(edge, handle, pin, ...pins);
  return { group, edge };
}

/** A pompom of ruffled petals: a marigold. */
function flowerGeometry(petals: number, length: number) {
  const positions: number[] = [];
  const colors: number[] = [];
  const up = new Vector3();
  const side = new Vector3();
  for (let i = 0; i < petals; i++) {
    const y = 1 - (i / petals) * 1.25;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const a = i * 2.39996;
    const dir = new Vector3(Math.cos(a) * r, Math.sin(a) * r, y);
    side.set(-Math.sin(a), Math.cos(a), 0);
    up.crossVectors(dir, side).normalize();
    const reach = length * (0.72 + 0.28 * r);
    const w = reach * 0.42;
    const at = (d: number, s: number, u: number) =>
      positions.push(
        dir.x * d + side.x * s + up.x * u,
        dir.y * d + side.y * s + up.y * u,
        dir.z * d + side.z * s + up.z * u
      );
    const fan = [
      [0.12, 0, 0],
      [reach * 0.72, -w, 0.02],
      [reach, -w * 0.45, 0.07],
      [reach * 0.93, 0, 0.03],
      [reach, w * 0.45, 0.07],
      [reach * 0.72, w, 0.02]
    ];
    for (let k = 1; k < fan.length - 1; k++) {
      for (const p of [fan[0], fan[k], fan[k + 1]]) {
        at(p[0], p[1], p[2]);
        const tone = p === fan[0] ? 0.45 : 0.8 + 0.2 * p[0];
        colors.push(tone, tone * (p === fan[0] ? 0.8 : 1), tone);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

/** A groom's marigold garland, laid over the shoulders. */
export function createGarland() {
  const count = 74;
  const petals = (color: string) =>
    new MeshPhysicalMaterial({ color, vertexColors: true, roughness: 0.6, sheen: 0.25, sheenRoughness: 0.5, sheenColor: '#ff9a3c', clearcoat: 0.25, clearcoatRoughness: 0.2, side: 2, envMapIntensity: 0.5 });
  const geometry = flowerGeometry(70, 1);
  const strings = [new InstancedMesh(geometry, petals('#ee5a04'), count), new InstancedMesh(geometry, petals('#f09a08'), count)];
  const path = new CatmullRomCurve3(
    [
      new Vector3(0, -1.2, -0.72), new Vector3(0.5, -1.28, -0.4), new Vector3(0.74, -1.5, 0.1), new Vector3(0.52, -1.84, 0.62),
      new Vector3(0, -2.2, 0.86), new Vector3(-0.52, -1.84, 0.62), new Vector3(-0.74, -1.5, 0.1), new Vector3(-0.5, -1.28, -0.4)
    ],
    true
  );
  const dummy = new Object3D();
  const group = new Group();
  strings.forEach((mesh) => (mesh.frustumCulled = false));
  group.add(...strings);
  return {
    group,
    /** 0 is above the head, 1 is resting on the shoulders. */
    update: (amount: number) => {
      group.visible = amount > 0.001;
      if (!group.visible) return;
      const settle = 1 - Math.pow(1 - amount, 3);
      group.position.y = (1 - settle) * 3.4;
      strings.forEach((mesh, row) => {
        for (let i = 0; i < count; i++) {
          const at = (i + row * 0.5) / count;
          path.getPointAt(at, dummy.position);
          dummy.position.y += row * 0.11 - 0.02;
          dummy.position.x *= 1 - row * 0.1;
          dummy.position.z *= 1 - row * 0.06;
          dummy.rotation.set(-0.5 + Math.sin(i * 2.3) * 0.5, dummy.position.x * 1.1 + (dummy.position.z < 0 ? Math.PI : 0), i * 1.9);
          dummy.scale.setScalar(0.098 + 0.012 * Math.sin(i * 3.1));
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
      });
    }
  };
}

/** Her wedding jewellery: gold earrings, a maang tikka and white flowers round the bun. */
export function createBridal() {
  const gold = detail(new MeshStandardMaterial({ color: '#e0a83e', metalness: 1, roughness: 0.2, side: 2, envMapIntensity: 1.3 }), { map: 'skin', scale: 4, bump: 0.14, rough: 0.15 });
  const ruby = new MeshPhysicalMaterial({ color: '#9c1226', roughness: 0.08, clearcoat: 1, emissive: '#c0102c', emissiveIntensity: 0.5 });
  const group = new Group();
  const jewels = new Group();
  const bell = new LatheGeometry([[0.0, 0.1], [0.035, 0.095], [0.07, 0.05], [0.085, 0.0], [0.092, -0.015]].map(([x, y]) => new Vector2(x, y)), 24);
  const bead = new SphereGeometry(0.014, 10, 8);
  for (const side of [1, -1]) {
    const drop = new Group();
    const stud = new Mesh(new SphereGeometry(0.045, 16, 12), gold);
    const dome = new Mesh(bell, gold);
    dome.position.y = -0.17;
    drop.add(stud, dome);
    for (let i = 0; i < 10; i++) {
      const pearl = new Mesh(bead, gold);
      const a = (i / 10) * Math.PI * 2;
      pearl.position.set(Math.cos(a) * 0.088, -0.2, Math.sin(a) * 0.088);
      drop.add(pearl);
    }
    drop.position.set(side * 0.8, -0.22, -0.02);
    jewels.add(drop);
  }
  // The chain follows the parting down to the forehead.
  const chain: Vector3[] = [];
  for (let i = 0; i <= 8; i++) {
    const a = 0.25 + (i / 8) * 0.95;
    chain.push(new Vector3(0, 0.38 + 0.835 * 1.07 * Math.cos(a), -0.1 + 0.905 * 1.07 * Math.sin(a)));
  }
  jewels.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(chain), 40, 0.011, 8), gold));
  const end = chain[chain.length - 1];
  const pendant = new Mesh(new SphereGeometry(0.062, 20, 14), gold);
  pendant.scale.set(1, 1, 0.45);
  pendant.position.set(0, end.y - 0.05, end.z + 0.015);
  const stone = new Mesh(new SphereGeometry(0.034, 16, 12), ruby);
  stone.position.set(0, end.y - 0.05, end.z + 0.035);
  const tear = new Mesh(new SphereGeometry(0.02, 12, 10), gold);
  tear.position.set(0, end.y - 0.13, end.z + 0.02);
  jewels.add(pendant, stone, tear);
  // A ring of gold grains round the stone.
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const grain = new Mesh(new SphereGeometry(0.0095, 8, 6), gold);
    grain.position.set(Math.cos(a) * 0.05, end.y - 0.05 + Math.sin(a) * 0.05, end.z + 0.038);
    jewels.add(grain);
  }

  const count = 30;
  const white = new MeshStandardMaterial({ color: '#fff8ec', vertexColors: true, roughness: 0.8, side: 2, envMapIntensity: 0.6 });
  const flowers = new InstancedMesh(flowerGeometry(26, 1), white, count);
  flowers.frustumCulled = false;
  const dummy = new Object3D();
  const ring = new Group();
  ring.position.set(0, 1.13, -0.54);
  ring.rotation.x = -0.6;
  ring.add(flowers);
  group.add(jewels, ring);
  return {
    group,
    update: (amount: number) => {
      group.visible = amount > 0.001;
      if (!group.visible) return;
      jewels.visible = amount > 0.25;
      const shown = Math.min(1, Math.max(0, (amount - 0.25) / 0.5));
      jewels.position.y = (1 - shown) * 0.25;
      jewels.scale.setScalar(0.9 + 0.1 * shown);
      for (let i = 0; i < count; i++) {
        // The flowers open one after another round the bun.
        const open = Math.min(1, Math.max(0, amount * 2.4 - 0.9 - (i / count) * 0.5));
        const a = (i / count) * Math.PI * 2;
        dummy.position.set(Math.cos(a) * 0.37, 0.02 * Math.sin(i * 2.1), Math.sin(a) * 0.37);
        dummy.rotation.set(Math.sin(a) * 0.9, i * 1.7, -Math.cos(a) * 0.9);
        dummy.scale.setScalar(0.075 * open + 0.0001);
        dummy.updateMatrix();
        flowers.setMatrixAt(i, dummy.matrix);
      }
      flowers.instanceMatrix.needsUpdate = true;
    }
  };
}

/** Frees every geometry and material below a node. */
export function disposeTree(root: Object3D) {
  root.traverse((node) => {
    if (node instanceof Mesh) {
      node.geometry.dispose();
      (node.material as MeshStandardMaterial).dispose();
    }
  });
}


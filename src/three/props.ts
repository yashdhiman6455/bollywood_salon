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
  MeshStandardMaterial,
  Object3D,
  PMREMGenerator,
  Scene,
  Shape,
  SplineCurve,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  type WebGLRenderer
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/** Soft studio reflections, so the steel reads as metal. */
export function lightStudio(scene: Scene, renderer: WebGLRenderer) {
  const generator = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const target = generator.fromScene(room, 0.04);
  scene.environment = target.texture;
  room.dispose();
  generator.dispose();
  return () => target.dispose();
}

export const steelMaterial = () =>
  new MeshStandardMaterial({ color: '#dfe6e8', metalness: 1, roughness: 0.2, envMapIntensity: 1.15 });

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
  const group = new Group();
  group.add(upper, lower, screw);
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
  new MeshStandardMaterial({ color, roughness, metalness: 0, envMapIntensity: 0.8 });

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
  const handle = new Mesh(new CapsuleGeometry(0.135, 0.72, 12, 32), shell);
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
  group.add(body, handle, button, cable);
  return group;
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
  return { group, blade };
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
  const group = new Group();
  group.add(edge, handle, pin);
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
    new MeshStandardMaterial({ color, vertexColors: true, roughness: 0.75, side: 2, envMapIntensity: 0.5 });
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

/** Frees every geometry and material below a node. */
export function disposeTree(root: Object3D) {
  root.traverse((node) => {
    if (node instanceof Mesh) {
      node.geometry.dispose();
      (node.material as MeshStandardMaterial).dispose();
    }
  });
}


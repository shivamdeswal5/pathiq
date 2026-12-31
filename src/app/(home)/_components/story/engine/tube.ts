import {
  BackSide,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Plane,
  PlaneGeometry,
  Shape,
  Vector2,
  Vector3,
  type BufferGeometry,
  type Material,
  type WebGLRenderer,
} from 'three';
import { mix } from './easing';
import { makeShadow, makeSticker } from './tube-pictures';

// One unit is the width of the glass, as on a real 13 x 75 mm tube.
const RADIUS = 0.5;
const INNER_RADIUS = RADIUS - 0.055;
const BOTTOM = -2.765;
const INNER_BOTTOM = BOTTOM + 0.055;
const TOP = 2.765;
const CAP = 1.3;
const GLASS_TOP = CAP + 0.3;
const CAP_RIBS = 56;
const STICKER_STEPS = 96;
const EMPTY_SHARE = 0.2;

export const TUBE_LENGTH = TOP - BOTTOM;

const outline = (...points: [number, number][]) => points.map(([x, y]) => new Vector2(x, y));

/** A wall with a round bottom. */
const roundWall = (radius: number, bottom: number) => {
  const curve = Array.from({ length: 19 }, (_, i): [number, number] => {
    const angle = ((i / 18) * Math.PI) / 2;
    return [Math.sin(angle) * radius, bottom + radius - Math.cos(angle) * radius];
  });
  return outline(...curve, [radius, GLASS_TOP]);
};

function makeCapParts(): BufferGeometry[] {
  const ribs = new Shape();
  for (let i = 0; i <= CAP_RIBS * 6; i++) {
    const angle = (i / (CAP_RIBS * 6)) * Math.PI * 2;
    const radius = 0.588 + 0.011 * Math.tanh(2.2 * Math.cos(angle * CAP_RIBS));
    ribs[i ? 'lineTo' : 'moveTo'](Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  return [
    new ExtrudeGeometry(ribs, { depth: 0.92, bevelEnabled: false, curveSegments: 1 }).rotateX(-Math.PI / 2).translate(0, CAP + 0.26, 0),
    new LatheGeometry(outline([0.515, CAP], [0.6, CAP], [0.618, CAP + 0.02], [0.618, CAP + 0.25], [0.6, CAP + 0.28], [0.58, CAP + 0.28]), 96),
    new LatheGeometry(
      outline([0.58, TOP - 0.3], [0.6, TOP - 0.29], [0.604, TOP - 0.07], [0.585, TOP - 0.02], [0.55, TOP], [0.4, TOP], [0.37, TOP - 0.06], [0.36, TOP - 0.16], [0, TOP - 0.16]),
      96,
    ),
  ];
}

/** Points spread evenly inside the glass, always the same ones. They tell how high the blood stands when the tube leans. */
function fillWithPoints(count: number): Vector3[] {
  const points: Vector3[] = [];
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const middleOfCurve = INNER_BOTTOM + INNER_RADIUS;
  while (points.length < count) {
    const point = new Vector3((random() * 2 - 1) * INNER_RADIUS, mix(INNER_BOTTOM, GLASS_TOP, random()), (random() * 2 - 1) * INNER_RADIUS);
    const isInside = Math.hypot(point.x, Math.min(0, point.y - middleOfCurve), point.z) < INNER_RADIUS;
    if (isInside) points.push(point);
  }
  return points;
}

/** `clearGlass` bends the light behind it. It looks best and costs the most, so phones get a simpler glass. */
export function makeTube(renderer: WebGLRenderer, fontFamily: string, clearGlass: boolean) {
  const group = new Group();
  const spin = new Group();
  group.add(spin);
  const add = (geometry: BufferGeometry, material: Material, order = 0) => {
    const mesh = new Mesh(geometry, material);
    mesh.renderOrder = order;
    spin.add(mesh);
    return mesh;
  };

  const plastic = new MeshPhysicalMaterial({ color: '#8a80b8', roughness: 0.5, clearcoat: 0.18, clearcoatRoughness: 0.5, envMapIntensity: 0.75 });
  makeCapParts().forEach((part) => add(part, plastic));

  // The blood fills the whole glass; everything above its level is cut away.
  const level = new Plane();
  const inside = new LatheGeometry([...roundWall(INNER_RADIUS, INNER_BOTTOM), new Vector2(0, GLASS_TOP)], 72);
  const blood = new MeshPhysicalMaterial({ color: '#52000c', roughness: 0.3, clearcoat: 0.35, envMapIntensity: 0.28, clippingPlanes: [level] });
  const bloodSurface = new MeshBasicMaterial({ color: '#6e0a16', side: BackSide, clippingPlanes: [level] });
  add(inside, blood, 1);
  add(inside, bloodSurface, 1);

  const glass = add(
    new LatheGeometry(roundWall(RADIUS, BOTTOM), 96),
    clearGlass
      ? new MeshPhysicalMaterial({ color: '#f4fbfb', roughness: 0.03, transmission: 1, thickness: 0.16, ior: 1.36, envMapIntensity: 1.25, clearcoat: 1, clearcoatRoughness: 0.02 })
      : new MeshPhysicalMaterial({ color: '#e4f1f1', roughness: 0.04, transparent: true, opacity: 0.2, envMapIntensity: 1.8, clearcoat: 1, depthWrite: false }),
    3,
  );

  const picture = makeSticker(fontFamily, renderer.capabilities.getMaxAnisotropy());
  const paper = new MeshStandardMaterial({ map: picture, roughness: 0.72, envMapIntensity: 0.8, side: DoubleSide });
  const sticker = add(new CylinderGeometry(RADIUS + 0.008, RADIUS + 0.008, 1.86, STICKER_STEPS, 1, true, -2.1, 4.2).translate(0, -0.12, 0), paper, 4);

  const shadowMaterial = new MeshBasicMaterial({ map: makeShadow(), transparent: true, depthWrite: false, toneMapped: false });
  const shadow = new Mesh(new PlaneGeometry(2.7, 7.3), shadowMaterial);
  shadow.renderOrder = -5;

  const points = fillWithPoints(700);
  const heights = new Float32Array(points.length);
  const up = new Vector3();
  const place = new Vector3();

  return {
    group,
    spin,
    shadow,
    shadowMaterial,
    /** Keeps the blood level, and always the same amount of it, however the tube leans. `slosh` tilts its surface. */
    levelBlood(slosh: number) {
      group.updateMatrixWorld(true);
      up.set(Math.sin(slosh), Math.cos(slosh), 0);
      points.forEach((point, i) => { heights[i] = place.copy(point).applyMatrix4(spin.matrixWorld).dot(up); });
      heights.sort();
      level.normal.copy(up).negate();
      level.constant = heights[Math.floor(points.length * (1 - EMPTY_SHARE))];
    },
    /** 0 to 1: the sticker wraps itself around the glass. */
    wrapSticker(share: number) {
      sticker.visible = share > 0.01;
      sticker.geometry.setDrawRange(0, Math.round(STICKER_STEPS * share) * 6);
    },
    fadeIn(share: number) {
      group.visible = share > 0.01;
      glass.visible = share > 0.5;
      for (const material of [plastic, blood, bloodSurface, paper]) {
        material.transparent = share < 1;
        material.opacity = share;
      }
    },
  };
}

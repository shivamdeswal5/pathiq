import { Color, DoubleSide, Mesh, MeshBasicMaterial, PlaneGeometry, PMREMGenerator, Scene, type Texture, type WebGLRenderer } from 'three';

type Panel = [color: string, light: number, x: number, y: number, z: number, width: number, height: number];

/** Soft white lamps, and dark cards that give clear glass its edges on a light page. */
const PANELS: Panel[] = [
  ['#ffffff', 7, -5, 2, 4, 1.6, 9],
  ['#ffffff', 3.5, 6, 1, 3, 2.6, 8],
  ['#ffffff', 4, 0, 8, 0, 8, 5],
  ['#0a2b31', 1, -7, 0, -1.5, 3, 12],
  ['#0a2b31', 1, 7, 0, -2, 3, 12],
  ['#38545a', 1, 0, -8, 0, 12, 12],
];

/** A photo studio, seen only as reflections in the tube. */
export function makeStudio(renderer: WebGLRenderer): Texture {
  const scene = new Scene();
  scene.background = new Color('#c3d0d1');
  for (const [color, light, x, y, z, width, height] of PANELS) {
    const panel = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(light), side: DoubleSide }));
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    scene.add(panel);
  }
  const generator = new PMREMGenerator(renderer);
  const { texture } = generator.fromScene(scene, 0.02);
  generator.dispose();
  return texture;
}

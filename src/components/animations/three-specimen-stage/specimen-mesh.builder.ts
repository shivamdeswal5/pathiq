import * as THREE from 'three';
import {
  SPECIMEN_STAGE_CONFIG,
  createBarcodeCanvasTexture,
} from './barcode-texture.helper';

export { SPECIMEN_STAGE_CONFIG };

export interface SpecimenRig {
  rootGroup: THREE.Group;
  tubeGroup: THREE.Group;
  laserGroup: THREE.Group;
}

export function buildSpecimenRig(): SpecimenRig {
  const rootGroup = new THREE.Group();
  const tubeGroup = new THREE.Group();
  const laserGroup = new THREE.Group();

  const glassGeometry = new THREE.CylinderGeometry(
    SPECIMEN_STAGE_CONFIG.tubeRadius,
    SPECIMEN_STAGE_CONFIG.tubeRadius,
    SPECIMEN_STAGE_CONFIG.tubeHeight,
    SPECIMEN_STAGE_CONFIG.radialSegments,
    1,
    false,
  );
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe6f6f4,
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    metalness: 0.05,
    reflectivity: 0.95,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    depthWrite: false,
  });
  tubeGroup.add(new THREE.Mesh(glassGeometry, glassMaterial));

  const baseSphereGeo = new THREE.SphereGeometry(
    SPECIMEN_STAGE_CONFIG.tubeRadius,
    SPECIMEN_STAGE_CONFIG.radialSegments,
    24,
    0,
    Math.PI * 2,
    Math.PI / 2,
    Math.PI / 2,
  );
  const baseGlassMesh = new THREE.Mesh(baseSphereGeo, glassMaterial);
  baseGlassMesh.position.y = -SPECIMEN_STAGE_CONFIG.tubeHeight / 2;
  tubeGroup.add(baseGlassMesh);

  const bloodGeo = new THREE.CylinderGeometry(
    SPECIMEN_STAGE_CONFIG.tubeRadius - SPECIMEN_STAGE_CONFIG.glassWallThickness,
    SPECIMEN_STAGE_CONFIG.tubeRadius - SPECIMEN_STAGE_CONFIG.glassWallThickness,
    SPECIMEN_STAGE_CONFIG.bloodHeight,
    SPECIMEN_STAGE_CONFIG.radialSegments,
  );
  const bloodMat = new THREE.MeshPhysicalMaterial({
    color: SPECIMEN_STAGE_CONFIG.bloodCrimsonColor,
    roughness: 0.16,
    metalness: 0.05,
    clearcoat: 0.85,
  });
  const bloodMesh = new THREE.Mesh(bloodGeo, bloodMat);
  bloodMesh.position.y =
    -SPECIMEN_STAGE_CONFIG.tubeHeight / 2 + SPECIMEN_STAGE_CONFIG.bloodHeight / 2 + 0.04;
  tubeGroup.add(bloodMesh);

  const capGeo = new THREE.CylinderGeometry(
    SPECIMEN_STAGE_CONFIG.tubeRadius * 1.12,
    SPECIMEN_STAGE_CONFIG.tubeRadius * 1.04,
    SPECIMEN_STAGE_CONFIG.capHeight,
    SPECIMEN_STAGE_CONFIG.radialSegments,
  );
  const capMat = new THREE.MeshStandardMaterial({
    color: SPECIMEN_STAGE_CONFIG.capLavenderColor,
    roughness: 0.42,
    metalness: 0.12,
  });
  const capMesh = new THREE.Mesh(capGeo, capMat);
  capMesh.position.y = SPECIMEN_STAGE_CONFIG.tubeHeight / 2 + SPECIMEN_STAGE_CONFIG.capHeight / 2 - 0.08;
  tubeGroup.add(capMesh);

  const collarGeo = new THREE.TorusGeometry(SPECIMEN_STAGE_CONFIG.tubeRadius * 1.11, 0.045, 16, 48);
  const collarMesh = new THREE.Mesh(collarGeo, capMat);
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.y = SPECIMEN_STAGE_CONFIG.tubeHeight / 2 - 0.04;
  tubeGroup.add(collarMesh);

  const barcodeTex = createBarcodeCanvasTexture();
  const labelGeo = new THREE.CylinderGeometry(
    SPECIMEN_STAGE_CONFIG.tubeRadius + 0.008,
    SPECIMEN_STAGE_CONFIG.tubeRadius + 0.008,
    SPECIMEN_STAGE_CONFIG.barcodeHeight,
    36,
    1,
    true,
    -SPECIMEN_STAGE_CONFIG.barcodeArcTheta / 2,
    SPECIMEN_STAGE_CONFIG.barcodeArcTheta,
  );
  const labelMat = new THREE.MeshStandardMaterial({
    map: barcodeTex,
    roughness: 0.6,
    metalness: 0.02,
    side: THREE.FrontSide,
  });
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.y = 0.25;
  tubeGroup.add(labelMesh);

  const scanRingGeo = new THREE.TorusGeometry(SPECIMEN_STAGE_CONFIG.tubeRadius + 0.28, 0.014, 12, 64);
  const scanMat = new THREE.MeshBasicMaterial({
    color: SPECIMEN_STAGE_CONFIG.laserColor,
    transparent: true,
    opacity: 0.9,
  });
  const scanRing = new THREE.Mesh(scanRingGeo, scanMat);
  scanRing.rotation.x = Math.PI / 2;
  laserGroup.add(scanRing);

  const beamDiscGeo = new THREE.RingGeometry(
    SPECIMEN_STAGE_CONFIG.tubeRadius + 0.02,
    SPECIMEN_STAGE_CONFIG.tubeRadius + 0.28,
    48,
  );
  const beamDiscMat = new THREE.MeshBasicMaterial({
    color: SPECIMEN_STAGE_CONFIG.laserColor,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beamDisc = new THREE.Mesh(beamDiscGeo, beamDiscMat);
  beamDisc.rotation.x = Math.PI / 2;
  laserGroup.add(beamDisc);

  tubeGroup.rotation.z = -0.18;
  rootGroup.add(tubeGroup);
  rootGroup.add(laserGroup);

  return { rootGroup, tubeGroup, laserGroup };
}

export function disposeSpecimenRig(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of materials) {
        const record = mat as THREE.MeshStandardMaterial;
        record.map?.dispose();
        mat.dispose();
      }
    }
  });
}

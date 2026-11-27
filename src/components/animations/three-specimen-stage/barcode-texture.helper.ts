import * as THREE from 'three';

export const SPECIMEN_STAGE_CONFIG = {
  maxPixelRatio: 2,
  tubeRadius: 0.56,
  tubeHeight: 3.1,
  glassWallThickness: 0.04,
  bloodHeight: 1.75,
  capHeight: 0.58,
  barcodeArcTheta: Math.PI * 1.15,
  barcodeHeight: 1.15,
  laserSweepAmplitude: 0.62,
  laserColor: 0x17c9b0,
  capLavenderColor: 0x6d4aff,
  bloodCrimsonColor: 0x7f111c,
  radialSegments: 48,
} as const;

export function createBarcodeCanvasTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#F4F5F2';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('PATHIQ LABOS  •  R-1048', 30, 56);

    ctx.fillStyle = '#0D9488';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('50×25mm EDTA K2', 420, 56);

    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(30, 72, canvas.width - 60, 2);

    const barWidths = [4, 2, 6, 3, 2, 5, 4, 2, 7, 3, 2, 4, 6, 2, 5, 3, 4, 6, 2, 3, 5, 4, 2, 6, 3, 4];
    let x = 36;
    ctx.fillStyle = '#0F172A';
    for (let repeat = 0; repeat < 2; repeat++) {
      for (let i = 0; i < barWidths.length; i++) {
        const w = barWidths[i] * 2.1;
        if (i % 2 === 0 && x + w < canvas.width - 40) {
          ctx.fillRect(x, 96, w, 126);
        }
        x += w + 3;
      }
    }

    ctx.fillStyle = '#334155';
    ctx.font = '600 22px monospace';
    ctx.fillText('CBC + HbA1c  |  27 NOV  |  50×25mm LABEL', 30, 272);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

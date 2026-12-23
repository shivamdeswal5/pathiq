interface TargetPoint {
  x: number;
  y: number;
}

export interface MousePosition {
  x: number | undefined;
  y: number | undefined;
}

const PHYSICS = {
  baseSize: 1.85,
  attractionBase: 0.125,
  noiseBase: 0.26,
  friction: 0.91,
  mouseRadius: 120,
  mouseDisperseStrength: 1.85,
  settleThreshold: 4,
  settleAttractionMultiplier: 0.2,
  settleNoiseMultiplier: 0.45,
  maxParticles: 3400,
} as const;

/** One dot: pulled to its place in the text, pushed away by the pointer. */
export class ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  size: number;
  color: string;
  attractionOffset: number;
  noiseOffset: number;

  constructor(
    targetX: number,
    targetY: number,
    width: number,
    height: number,
    palette: readonly string[],
  ) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 7;
    this.vy = (Math.random() - 0.5) * 7;
    this.targetX = targetX;
    this.targetY = targetY;
    this.size = PHYSICS.baseSize + Math.random() * 0.85;
    this.color = palette[Math.floor(Math.random() * palette.length)];
    this.attractionOffset = (Math.random() - 0.5) * 0.03;
    this.noiseOffset = (Math.random() - 0.5) * 0.12;
  }

  update(mouse: MousePosition): void {
    const dxTarget = this.targetX - this.x;
    const dyTarget = this.targetY - this.y;
    const distTarget = Math.hypot(dxTarget, dyTarget);

    let attraction = Math.max(0.01, PHYSICS.attractionBase + this.attractionOffset);
    let noise = Math.max(0, PHYSICS.noiseBase + this.noiseOffset);

    if (distTarget < PHYSICS.settleThreshold) {
      attraction *= PHYSICS.settleAttractionMultiplier;
      noise *= PHYSICS.settleNoiseMultiplier;
    }

    let forceX = 0;
    let forceY = 0;

    if (mouse.x !== undefined && mouse.y !== undefined) {
      const dxMouse = this.x - mouse.x;
      const dyMouse = this.y - mouse.y;
      const distMouse = Math.hypot(dxMouse, dyMouse);

      if (distMouse < PHYSICS.mouseRadius && distMouse > 0) {
        const angle = Math.atan2(dyMouse, dxMouse);
        const disperse =
          ((PHYSICS.mouseRadius - distMouse) / PHYSICS.mouseRadius) *
          PHYSICS.mouseDisperseStrength;
        forceX += Math.cos(angle) * disperse;
        forceY += Math.sin(angle) * disperse;
        attraction *= 0.1;
      }
    }

    if (distTarget > 0.01) {
      forceX += (dxTarget / distTarget) * attraction * Math.min(distTarget, 96) * 0.13;
      forceY += (dyTarget / distTarget) * attraction * Math.min(distTarget, 96) * 0.13;
    }

    forceX += (Math.random() - 0.5) * noise;
    forceY += (Math.random() - 0.5) * noise;

    this.vx = (this.vx + forceX) * PHYSICS.friction;
    this.vy = (this.vy + forceY) * PHYSICS.friction;
    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

/** Draws the text off screen and returns the points that are inside the letters. */
export function sampleTextPoints(
  text: string,
  width: number,
  height: number,
  density: number,
): TargetPoint[] {
  if (width <= 0 || height <= 0 || !text.trim()) return [];

  const offscreen = document.createElement('canvas');
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return [];

  const upper = text.toUpperCase();
  const fontFamily = "'Manrope', system-ui, -apple-system, sans-serif";
  let fontSize = 24;
  const maxFontSize = Math.min(320, Math.floor(height * 0.88));

  for (let fs = maxFontSize; fs >= 24; fs -= 2) {
    ctx.font = `800 ${fs}px ${fontFamily}`;
    const metrics = ctx.measureText(upper);
    const textHeight =
      (metrics.actualBoundingBoxAscent || fs * 0.75) +
      (metrics.actualBoundingBoxDescent || fs * 0.25);

    if (metrics.width < width * 0.9 && textHeight < height * 0.85) {
      fontSize = fs;
      break;
    }
  }

  ctx.clearRect(0, 0, width, height);
  ctx.font = `800 ${fontSize}px ${fontFamily}`;
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(upper, width / 2, height / 2);

  const imageData = ctx.getImageData(0, 0, width, height).data;
  const points: TargetPoint[] = [];

  for (let y = 0; y < height; y += density) {
    for (let x = 0; x < width; x += density) {
      const alpha = imageData[(y * width + x) * 4 + 3];
      if (alpha > 128) {
        points.push({ x, y });
      }
    }
  }

  if (points.length <= PHYSICS.maxParticles) return points;

  const stride = Math.ceil(points.length / PHYSICS.maxParticles);
  return points.filter((_, index) => index % stride === 0);
}

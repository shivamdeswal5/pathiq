'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

interface ParticleTypographyProps {
  text?: string;
  className?: string;
  palette?: readonly string[];
  density?: number;
}

interface TargetPoint {
  x: number;
  y: number;
}

interface MousePosition {
  x: number | undefined;
  y: number | undefined;
}

const DEFAULT_PALETTE = [
  '#17C9B0',
  '#45DEC8',
  '#8BECE0',
  '#F4F5F2',
  '#CBD5E1',
  '#17C9B0',
] as const;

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

class ParticleNode {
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

function sampleTextPoints(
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

/**
 * Hero-scale interactive Canvas 2D particle wordmark aligned to Manrope & #17C9B0.
 */
export function ParticleTypography({
  text = 'PATHIQ',
  className,
  palette = DEFAULT_PALETTE,
  density = 4,
}: ParticleTypographyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: ParticleNode[] = [];
    let rafId: number | null = null;
    let isVisible = true;
    let width = 0;
    let height = 0;
    const mouse: MousePosition = { x: undefined, y: undefined };

    const rebuild = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(280, Math.floor(rect.width));
      const nextHeight = Math.max(120, Math.floor(rect.height));

      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const effectiveDensity = width < 640 ? Math.max(density, 5) : density;
      const points = sampleTextPoints(text, width, height, effectiveDensity);
      particles = points.map((pt) => new ParticleNode(pt.x, pt.y, width, height, palette));
    };

    const tick = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update(mouse);
        particles[i].draw(ctx);
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === null && isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      mouse.x = undefined;
      mouse.y = undefined;
    };

    rebuild();
    startLoop();

    const resizeObserver = new ResizeObserver(rebuild);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [density, palette, prefersReducedMotion, text]);

  if (prefersReducedMotion) {
    return (
      <div
        className={cn('flex items-center justify-center select-none', className)}
        aria-label={text}
      >
        <span className="font-display font-extrabold tracking-[0.18em] text-5xl sm:text-7xl text-gradient-teal">
          {text}
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn('relative w-full overflow-hidden select-none', className)}
      aria-label={text}
    >
      <canvas ref={canvasRef} className="block w-full h-full cursor-crosshair" />
    </div>
  );
}

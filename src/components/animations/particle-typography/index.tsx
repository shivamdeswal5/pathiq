'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import { ParticleNode, sampleTextPoints, type MousePosition } from './particles';

interface ParticleTypographyProps {
  text?: string;
  className?: string;
  palette?: readonly string[];
  density?: number;
}

const DEFAULT_PALETTE = [
  '#17C9B0',
  '#45DEC8',
  '#8BECE0',
  '#F4F5F2',
  '#CBD5E1',
  '#17C9B0',
] as const;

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

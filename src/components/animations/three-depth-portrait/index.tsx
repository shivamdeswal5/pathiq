'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import * as THREE from 'three';
import { useReducedMotion, type MotionValue } from 'motion/react';
import { cn } from '@/lib/utils';
import {
  DEPTH_PORTRAIT_CONFIG,
  PORTRAIT_FRAGMENT_SHADER,
  PORTRAIT_VERTEX_SHADER,
} from './depth-shader.constants';

interface ThreeDepthPortraitProps {
  imageSrc: string;
  alt: string;
  scrollProgress?: MotionValue<number>;
  className?: string;
  priority?: boolean;
}

/**
 * Pure Three.js 2.5D depth-parallax shader portrait:
 * - Renders SSR <Image> immediately for crisp LCP first paint.
 * - Progressively upgrades to WebGL single-quad shader with damped mouse
 *   depth parallax, scroll zoom, and volumetric #17C9B0 rim shimmer.
 * - Pauses via IntersectionObserver when offscreen and disposes GPU memory cleanly.
 */
export function ThreeDepthPortrait({
  imageSrc,
  alt,
  scrollProgress,
  className,
  priority = true,
}: ThreeDepthPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, DEPTH_PORTRAIT_CONFIG.maxDevicePixelRatio);
    renderer.setPixelRatio(dpr);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);

    const uniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uResolution: { value: new THREE.Vector2(container.clientWidth || 1280, container.clientHeight || 720) },
      uImageResolution: { value: new THREE.Vector2(16, 9) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: scrollProgress?.get() ?? 0 },
      uTime: { value: 0 },
      uStrength: { value: DEPTH_PORTRAIT_CONFIG.parallaxStrength },
      uRimIntensity: { value: DEPTH_PORTRAIT_CONFIG.rimIntensity },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: PORTRAIT_VERTEX_SHADER,
      fragmentShader: PORTRAIT_FRAGMENT_SHADER,
      uniforms,
      transparent: true,
    });
    const quad = new THREE.Mesh(geometry, material);
    scene.add(quad);
    let isDisposed = false;
    let isVisible = true;
    let rafId = 0;
    const targetMouse = new THREE.Vector2(0, 0);
    const currentMouse = new THREE.Vector2(0, 0);

    const handleContextLost = (e: Event) => { e.preventDefault(); setWebglReady(false); };
    renderer?.domElement.addEventListener('webglcontextlost', handleContextLost);
    const textureLoader = new THREE.TextureLoader();
    const loadedTexture = textureLoader.load(imageSrc, (tex) => {
      if (isDisposed || !renderer || renderer.getContext().isContextLost()) { tex.dispose(); return; }
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      uniforms.uTexture.value = tex;
      const img = tex.image as { width?: number; height?: number } | undefined;
      if (img?.width && img?.height) uniforms.uImageResolution.value.set(img.width, img.height);
      setWebglReady(true);
    });

    const updateSize = () => {
      if (!renderer || !container) return;
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(container);

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetMouse.set(nx, ny);
    };

    const handlePointerLeave = () => {
      targetMouse.set(0, 0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const unsubscribeScroll = scrollProgress?.on('change', (val) => {
      uniforms.uScroll.value = val;
    });

    const startTime = performance.now();
    const renderLoop = (now: number) => {
      rafId = window.requestAnimationFrame(renderLoop);
      if (!isVisible || !uniforms.uTexture.value || !renderer || renderer.getContext().isContextLost()) return;

      currentMouse.lerp(targetMouse, DEPTH_PORTRAIT_CONFIG.pointerDamping);
      uniforms.uMouse.value.copy(currentMouse);
      uniforms.uTime.value = (now - startTime) * 0.001;
      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      unsubscribeScroll?.();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      renderer?.domElement.removeEventListener('webglcontextlost', handleContextLost);
      geometry.dispose();
      material.dispose();
      loadedTexture.dispose();
      renderer?.dispose();
    };
  }, [imageSrc, prefersReducedMotion, scrollProgress]);

  return (
    <div ref={containerRef} className={cn('relative w-full h-full overflow-hidden', className)}>
      <Image
        src={imageSrc}
        alt={alt}
        fill
        priority={priority}
        className="object-cover object-center"
        sizes="100vw"
      />
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn(
            'absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500',
            webglReady ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </div>
  );
}

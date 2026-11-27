'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion, type MotionValue } from 'motion/react';
import { cn } from '@/lib/utils';
import {
  SPECIMEN_STAGE_CONFIG,
  buildSpecimenRig,
  disposeSpecimenRig,
} from './specimen-mesh.builder';

interface ThreeSpecimenStageProps {
  scrollProgress?: MotionValue<number>;
  className?: string;
}

/**
 * Pure Three.js clinical specimen inspection stage:
 * Renders a translucent glass EDTA vacutainer, crimson column, lavender cap,
 * procedural 50x25mm barcode label, and an animated #17C9B0 laser scan ring
 * driven smoothly by scroll progression and subtle pointer tilt.
 */
export function ThreeSpecimenStage({ scrollProgress, className }: ThreeSpecimenStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, SPECIMEN_STAGE_CONFIG.maxPixelRatio));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.set(0, 0.1, 6.4);

    // 3-point clinical rim lighting setup
    const ambientLight = new THREE.AmbientLight(0xe2e8f0, 1.35);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 6);
    const tealRimLight = new THREE.DirectionalLight(SPECIMEN_STAGE_CONFIG.laserColor, 2.6);
    tealRimLight.position.set(-5, -1, 3);
    const topFillLight = new THREE.DirectionalLight(0xcbd5e1, 1.1);
    topFillLight.position.set(0, 6, -4);

    scene.add(ambientLight, keyLight, tealRimLight, topFillLight);

    const rig = buildSpecimenRig();
    scene.add(rig.rootGroup);

    let isVisible = true;
    let rafId = 0;
    let currentScroll = scrollProgress?.get() ?? 0.35;
    const pointerOffset = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const updateSize = () => {
      if (!renderer || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerOffset.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerOffset.targetY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const handlePointerLeave = () => {
      pointerOffset.targetX = 0;
      pointerOffset.targetY = 0;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const unsubscribeScroll = scrollProgress?.on('change', (v) => {
      currentScroll = v;
    });

    const startTime = performance.now();
    const animate = (now: number) => {
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
      if (!isVisible || !renderer) return;

      const t = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      pointerOffset.x += (pointerOffset.targetX - pointerOffset.x) * 0.08;
      pointerOffset.y += (pointerOffset.targetY - pointerOffset.y) * 0.08;

      rig.tubeGroup.rotation.y = currentScroll * Math.PI * 1.45 + pointerOffset.x * 0.42 + t * 0.18;
      rig.tubeGroup.rotation.x = pointerOffset.y * 0.18 + Math.sin(currentScroll * Math.PI) * 0.14;
      rig.laserGroup.position.y =
        0.25 + Math.sin(t * 2.2 + currentScroll * 10) * SPECIMEN_STAGE_CONFIG.laserSweepAmplitude;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      animate(performance.now());
    } else {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      unsubscribeScroll?.();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      disposeSpecimenRig(rig.rootGroup);
      renderer?.dispose();
    };
  }, [prefersReducedMotion, scrollProgress]);

  return (
    <div ref={containerRef} className={cn('relative w-full h-full select-none', className)}>
      <canvas ref={canvasRef} aria-label="Interactive 3D EDTA blood specimen and barcode scan" className="w-full h-full block" />
    </div>
  );
}

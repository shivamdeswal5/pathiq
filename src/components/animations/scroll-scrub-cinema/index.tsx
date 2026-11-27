'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { cn } from '@/lib/utils';
import { drawInterpolatedCinemaFrame } from './canvas-renderer';
import { preloadCinemaBitmaps, releaseCinemaBitmaps } from './frame-loader';

interface ScrollScrubCinemaProps {
  /** Optional intra-frame video drop-in scrubbed directly by scroll progress */
  videoSrc?: string;
  /** High-res photographic frame sequence rendered with 60fps cross-dissolve */
  frameUrls?: readonly string[];
  /** Optional fallback / final digital overlay revealed on scroll wipe */
  digitalLayer?: ReactNode;
  /** Initial physical analogue layer shown before frames hydrate */
  paperLayer?: ReactNode;
  className?: string;
  scrollProgress?: MotionValue<number>;
  /** Set true to skip legacy horizontal clip-path wipe when driving pure optical cinema */
  pureOpticalMode?: boolean;
}

export function ScrollScrubCinema({
  videoSrc,
  frameUrls,
  paperLayer,
  digitalLayer,
  className,
  scrollProgress: externalProgress,
  pureOpticalMode = true,
}: ScrollScrubCinemaProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bitmapsRef = useRef<(ImageBitmap | HTMLImageElement)[]>([]);
  const latestProgressRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();
  const [readyCount, setReadyCount] = useState(0);

  const { scrollYProgress: localProgress } = useScroll({
    target: stageRef,
    offset: ['start 0.85', 'end 0.25'],
  });

  const activeProgress = externalProgress ?? localProgress;
  const smoothProgress = useSpring(activeProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.22,
  });

  useEffect(() => {
    if (!frameUrls || frameUrls.length === 0) return;
    let cancelled = false;

    void preloadCinemaBitmaps(
      frameUrls,
      () => setReadyCount((prev) => prev + 1),
      () => cancelled,
    ).then((items) => {
      if (cancelled) {
        releaseCinemaBitmaps(items);
        return;
      }
      bitmapsRef.current = items;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        drawInterpolatedCinemaFrame(ctx, canvas.width, canvas.height, items, latestProgressRef.current);
      }
    });

    return () => {
      cancelled = true;
      releaseCinemaBitmaps(bitmapsRef.current);
      bitmapsRef.current = [];
    };
  }, [frameUrls]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(Math.round(stage.clientWidth * dpr), 640);
      const height = Math.max(Math.round(stage.clientHeight * dpr), 360);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      const ctx = canvas.getContext('2d');
      if (ctx && bitmapsRef.current.length > 0) {
        drawInterpolatedCinemaFrame(ctx, width, height, bitmapsRef.current, latestProgressRef.current);
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [readyCount]);

  useMotionValueEvent(smoothProgress, 'change', (progress) => {
    const clamped = Math.min(1, Math.max(0, progress));
    latestProgressRef.current = clamped;
    if (prefersReducedMotion) return;

    const videoEl = videoRef.current;
    if (videoEl && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
      videoEl.currentTime = clamped * videoEl.duration;
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx && bitmapsRef.current.length > 0) {
      drawInterpolatedCinemaFrame(ctx, canvas.width, canvas.height, bitmapsRef.current, clamped);
    }
  });

  const clipInset = useTransform(
    smoothProgress,
    [0.05, 0.85],
    ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
  );

  return (
    <div
      ref={stageRef}
      className={cn('relative w-full h-full overflow-hidden bg-[#09111B]', className)}
    >
      <div className="relative w-full h-full">
        {paperLayer}

        {videoSrc && (
          <video
            ref={videoRef}
            src={videoSrc}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        )}

        {frameUrls && frameUrls.length > 0 && (
          <canvas
            ref={canvasRef}
            aria-label="Scroll-playable diagnostic laboratory clinical sequence"
            className={cn(
              'absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-500',
              readyCount > 0 ? 'opacity-100' : 'opacity-0',
            )}
          />
        )}
      </div>

      {digitalLayer && !pureOpticalMode && (
        <motion.div
          style={prefersReducedMotion ? undefined : { clipPath: clipInset }}
          className="absolute inset-0 z-10 w-full h-full"
        >
          {digitalLayer}
        </motion.div>
      )}
    </div>
  );
}

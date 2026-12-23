'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
  type SpringOptions,
} from 'motion/react';
import { cn } from '@/lib/utils';

interface SpotlightBeamProps {
  className?: string;
  fill?: string;
}

/**
 * Dramatic diagonal volumetric spotlight beam adapted from Aceternity Spotlight.
 */
export function SpotlightBeam({ className, fill = '#2dd4bf' }: SpotlightBeamProps) {
  const filterId = useId();

  return (
    <svg
      className={cn(
        'animate-spotlight pointer-events-none absolute z-[1] h-[160%] w-[135%] lg:w-[85%] opacity-0',
        className,
      )}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
      aria-hidden="true"
    >
      <g filter={`url(#${filterId})`}>
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill={fill}
          fillOpacity="0.18"
        />
      </g>
      <defs>
        <filter
          id={filterId}
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="151" result="spotlight-blur" />
        </filter>
      </defs>
    </svg>
  );
}

interface CursorSpotlightProps {
  className?: string;
  size?: number;
  springOptions?: SpringOptions;
}

/**
 * Spring-interpolated cursor spotlight adapted from interactive-3d, with
 * proper named listener cleanup and reduced-motion opt-out.
 */
export function CursorSpotlight({
  className,
  size = 280,
  springOptions = { stiffness: 220, damping: 28 },
}: CursorSpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useSpring(0, springOptions);
  const mouseY = useSpring(0, springOptions);

  const spotlightLeft = useTransform(mouseX, (x) => `${x - size / 2}px`);
  const spotlightTop = useTransform(mouseY, (y) => `${y - size / 2}px`);

  const handleMouseMove = useCallback(
    (event: MouseEvent) => {
      const parent = containerRef.current?.parentElement;
      if (!parent) return;
      const { left, top } = parent.getBoundingClientRect();
      mouseX.set(event.clientX - left);
      mouseY.set(event.clientY - top);
    },
    [mouseX, mouseY],
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const parent = containerRef.current?.parentElement;
    if (!parent) return;

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => setIsHovered(false);

    parent.addEventListener('mousemove', handleMouseMove);
    parent.addEventListener('mouseenter', handleMouseEnter);
    parent.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      parent.removeEventListener('mousemove', handleMouseMove);
      parent.removeEventListener('mouseenter', handleMouseEnter);
      parent.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.22),rgba(6,182,212,0.08)_45%,transparent_75%)] blur-2xl transition-opacity duration-300',
        isHovered ? 'opacity-100' : 'opacity-0',
        className,
      )}
      style={{
        width: size,
        height: size,
        left: spotlightLeft,
        top: spotlightTop,
      }}
    />
  );
}

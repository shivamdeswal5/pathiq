'use client';

import { type ReactNode, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

type Direction = 'up' | 'down' | 'left' | 'right';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  viewportMargin?: string;
  as?: 'div' | 'section' | 'article' | 'span';
}

const DIRECTION_OFFSETS: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 1 },
  down: { x: 0, y: -1 },
  left: { x: 1, y: 0 },
  right: { x: -1, y: 0 },
};

const EASE_OUT_EXPO: [number, number, number, number] = [0.25, 0.4, 0, 1];

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  distance = 40,
  className,
  viewportMargin = '-80px',
  as = 'div',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, {
    once: true,
    margin: viewportMargin as `${number}px`,
  });

  if (prefersReducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const offset = DIRECTION_OFFSETS[direction];
  const Component = motion[as] as typeof motion.div;

  return (
    <Component
      ref={ref}
      className={className}
      initial={{ opacity: 0, x: offset.x * distance, y: offset.y * distance }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, x: offset.x * distance, y: offset.y * distance }
      }
      transition={{
        duration,
        delay,
        ease: EASE_OUT_EXPO,
      }}
      style={{ willChange: isInView ? 'auto' : 'transform, opacity' }}
    >
      {children}
    </Component>
  );
}

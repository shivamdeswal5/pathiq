'use client';

import { type ReactNode, useRef } from 'react';
import { type MotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface ScrollPinProps {
  pinHeight: number;
  children: (progress: MotionValue<number>) => ReactNode;
  className?: string;
}

export function ScrollPin({ pinHeight, children, className }: ScrollPinProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        height: prefersReducedMotion ? 'auto' : `${pinHeight * 100}vh`,
        position: 'relative',
      }}
    >
      <div
        className={
          prefersReducedMotion
            ? 'relative'
            : 'sticky top-16 h-[calc(100vh-4rem)] flex items-center'
        }
      >
        {children(progress)}
      </div>
    </div>
  );
}

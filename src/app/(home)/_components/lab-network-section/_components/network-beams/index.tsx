'use client';

import type { RefObject } from 'react';
import { AnimatedBeam } from '@/components/animations';

interface NetworkBeamsProps {
  containerRef: RefObject<HTMLDivElement | null>;
  coreRef: RefObject<HTMLButtonElement | null>;
  inputRefs: readonly RefObject<HTMLButtonElement | null>[];
  outputRefs: readonly RefObject<HTMLButtonElement | null>[];
}

const INPUT_BEAMS = [
  { curvature: -55, duration: 3.8, delay: 0 },
  { curvature: 0, duration: 4.3, delay: 0.4 },
  { curvature: 55, duration: 4.6, delay: 0.8 },
] as const;

const OUTPUT_BEAMS = [
  { curvature: -55, duration: 3.9, delay: 0.2 },
  { curvature: 0, duration: 4.4, delay: 0.6 },
  { curvature: 55, duration: 4.1, delay: 1.0 },
] as const;

export function NetworkBeams({
  containerRef,
  coreRef,
  inputRefs,
  outputRefs,
}: NetworkBeamsProps) {
  return (
    <div className="hidden md:block">
      {INPUT_BEAMS.map((beam, idx) => (
        <AnimatedBeam
          key={`in-${idx}`}
          containerRef={containerRef}
          fromRef={inputRefs[idx]}
          toRef={coreRef}
          curvature={beam.curvature}
          duration={beam.duration}
          delay={beam.delay}
          pathColor="#20344D"
          pathOpacity={0.65}
          gradientStartColor="#17C9B0"
          gradientStopColor="#6FE7D6"
        />
      ))}

      {OUTPUT_BEAMS.map((beam, idx) => (
        <AnimatedBeam
          key={`out-${idx}`}
          containerRef={containerRef}
          fromRef={outputRefs[idx]}
          toRef={coreRef}
          curvature={beam.curvature}
          reverse
          duration={beam.duration}
          delay={beam.delay}
          pathColor="#20344D"
          pathOpacity={0.65}
          gradientStartColor="#17C9B0"
          gradientStopColor="#F4F5F2"
        />
      ))}
    </div>
  );
}

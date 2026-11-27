'use client';

import { motion, useTransform, type MotionValue } from 'motion/react';
import { ThreeSpecimenStage } from '@/components/animations';

interface SpecimenOverlayProps {
  scrollProgress: MotionValue<number>;
}

/**
 * Spatial 3D Act-2 overlay:
 * Smoothly brings in the interactive 3D glass EDTA vacutainer + 50x25mm barcode
 * laser scan stage over the open right viewport region without boxes or borders.
 */
export function SpecimenOverlay({ scrollProgress }: SpecimenOverlayProps) {
  const opacity = useTransform(scrollProgress, [0.22, 0.30, 0.50, 0.58], [0, 1, 1, 0]);
  const translateY = useTransform(scrollProgress, [0.22, 0.32, 0.50, 0.58], [32, 0, 0, -28]);
  const scale = useTransform(scrollProgress, [0.22, 0.34, 0.50, 0.58], [0.92, 1, 1, 0.94]);

  return (
    <motion.div
      style={{ opacity, y: translateY, scale }}
      className="pointer-events-none absolute inset-y-0 right-0 z-15 w-full lg:w-[46%] flex items-center justify-center px-6"
    >
      <div className="relative w-[320px] xl:w-[390px] h-[420px] xl:h-[470px] pointer-events-auto">
        {/* Ambient radial backlight for borosilicate glass specular highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-10 rounded-full bg-[#17C9B0]/14 blur-3xl"
        />

        <ThreeSpecimenStage scrollProgress={scrollProgress} className="w-full h-full" />

        {/* Unboxed HUD reticle readouts anchored gently near lower frame */}
        <div className="pointer-events-none absolute -bottom-2 inset-x-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#17C9B0] bg-[#09111B]/75 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#17C9B0]/30">
          <span>R-1048 • EDTA K2</span>
          <span className="text-slate-300">50×25mm Code-128 Label</span>
        </div>
      </div>
    </motion.div>
  );
}

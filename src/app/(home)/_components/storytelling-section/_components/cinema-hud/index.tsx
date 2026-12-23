'use client';

import { AnimatePresence, motion, useReducedMotion, type MotionValue } from 'motion/react';
import { STORY_ACTS, type StoryActData } from '../../storytelling-section.constants';

interface CinemaHudProps {
  activeAct: StoryActData;
  activeActIndex: number;
  scrollProgress: MotionValue<number>;
  onJumpToAct: (index: number) => void;
}

/**
 * Unboxed GTA-6 margin HUD overlay for #how-it-works fullscreen cinema:
 * Copy and interactive controls sit cleanly inside upper/lower dark letterbox
 * zones so patient veins, barcodes, and pathologist faces stay unobstructed.
 */
export function CinemaHud({
  activeAct,
  activeActIndex,
  scrollProgress,
  onJumpToAct,
}: CinemaHudProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-6 sm:px-10 xl:px-14 py-6 sm:py-8">
      {/* Top Safe Margin Telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#09111B]/75 backdrop-blur-md border border-[#20344D]/80 text-[11px] font-mono uppercase tracking-[0.18em] text-[#17C9B0]">
          <span className="h-2 w-2 rounded-full bg-[#17C9B0]" />
          <span>Pathiq Clinical Reel • Scroll to Scrub</span>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-[#09111B]/75 backdrop-blur-md border border-[#20344D]/80 text-[11px] font-mono text-slate-300">
          <span className="text-[#17C9B0] font-semibold">REC //</span> {activeAct.timecode}
        </div>
      </div>

      {/* Bottom Letterbox Narrative & Direct Chapter Scrubber */}
      <div className="pointer-events-auto space-y-5 max-w-6xl">
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAct.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
                className="space-y-2.5"
              >
                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-[#17C9B0]/20 text-[#17C9B0] border border-[#17C9B0]/40 font-semibold">
                    {activeAct.time} • {activeAct.badge}
                  </span>
                  <span className="text-slate-300">{activeAct.routeHint}</span>
                </div>

                <h3 className="font-display text-2xl xl:text-3xl font-extrabold text-[#F4F5F2] tracking-tight leading-tight">
                  {activeAct.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  {activeAct.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="col-span-5 flex flex-wrap justify-end gap-2">
            {STORY_ACTS.map((act, idx) => {
              const isActive = idx === activeActIndex;
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => onJumpToAct(idx)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer backdrop-blur-md ${
                    isActive
                      ? 'bg-[#17C9B0] text-[#09111B] shadow-lg shadow-[#17C9B0]/20'
                      : 'bg-[#09111B]/70 text-slate-300 border border-[#20344D]/90 hover:border-[#17C9B0]/50 hover:text-white'
                  }`}
                >
                  0{act.actNumber} • {act.period}
                </button>
              );
            })}
          </div>
        </div>

        {/* Continuous Cinema Progress Hairline */}
        <div className="h-[3px] w-full rounded-full bg-[#20344D]/70 overflow-hidden">
          <motion.div
            className="h-full bg-[#17C9B0] origin-left"
            style={{ scaleX: scrollProgress }}
          />
        </div>
      </div>
    </div>
  );
}

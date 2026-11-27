'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export interface ChapterItem {
  id: string;
  code: string;
  label: string;
}

interface ChapterRailProps {
  chapters: readonly ChapterItem[];
}

/**
 * Slim GTA-6-inspired right-edge chapter indicator & Lenis-friendly jump rail.
 * Observes live viewport intersections and preserves high legibility across both
 * dark obsidian navy (#101D2D) and light clinical warm-white (#F4F5F2) bands.
 */
export function ChapterRail({ chapters }: ChapterRailProps) {
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? '');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const elements = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-42% 0px -42% 0px', threshold: 0.01 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapters]);

  const handleJump = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <nav
      aria-label="Page chapters"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-1.5 px-2.5 py-3 rounded-2xl bg-[#0B1522]/75 backdrop-blur-md border border-[#20344D]/80 shadow-xl"
    >
      {chapters.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => handleJump(chapter.id)}
            className="group flex items-center gap-2.5 py-1.5 px-2 rounded-lg text-right transition-colors cursor-pointer"
            aria-current={isActive ? 'true' : undefined}
          >
            <span
              className={cn(
                'font-mono text-[10px] tracking-[0.14em] uppercase transition-all duration-200',
                isActive
                  ? 'text-[#17C9B0] font-semibold opacity-100'
                  : 'text-slate-400 opacity-0 group-hover:opacity-100',
              )}
            >
              {chapter.code} {chapter.label}
            </span>
            <span
              className={cn(
                'h-[3px] rounded-full transition-all duration-300',
                isActive
                  ? 'w-5 bg-[#17C9B0] shadow-[0_0_8px_rgba(23,201,176,0.6)]'
                  : 'w-2 bg-slate-500/60 group-hover:w-3.5 group-hover:bg-slate-300',
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}

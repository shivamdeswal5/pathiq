'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { Container } from '@/components/ui/container';
import { ScrollScrubCinema } from '@/components/animations';
import { ScrollReveal, TextReveal } from '@/components/motion';
import { CINEMA_SEQUENCE_FRAMES, STORY_ACTS } from './storytelling-section.constants';
import { CinemaHud } from './_components/cinema-hud';
import { SpecimenOverlay } from './_components/specimen-overlay';
import { MobileStoryFeed } from './_components/mobile-story-feed';

export function StorytellingSuite() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeActIndex, setActiveActIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIndex = Math.min(
      STORY_ACTS.length - 1,
      Math.max(0, Math.floor(latest * STORY_ACTS.length)),
    );
    setActiveActIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  const jumpToAct = (index: number) => {
    setActiveActIndex(index);
    const runwayEl = runwayRef.current;
    if (!runwayEl) return;

    const runwayTop = runwayEl.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(0, runwayEl.offsetHeight - window.innerHeight);
    const targetY =
      runwayTop + ((index + 0.12) / STORY_ACTS.length) * scrollableDistance;

    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const activeAct = STORY_ACTS[activeActIndex];

  return (
    <section
      id="how-it-works"
      className="bg-[#09111B] text-[#F4F5F2] relative overflow-x-clip"
    >
      {/* Seamless Editorial Lead-In */}
      <div className="pt-20 sm:pt-24 pb-10">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <ScrollReveal direction="down">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.18em] bg-[#101D2D] text-[#17C9B0] border border-[#20344D]">
                How Pathiq Works
              </span>
            </ScrollReveal>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              <TextReveal text="From Venipuncture Draw" />{' '}
              <span className="text-gradient-teal block sm:inline">
                to Signed Digital Report.
              </span>
            </h2>

            <ScrollReveal direction="up" delay={0.12}>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Scroll to play forward through the real clinical workflow — venipuncture, 50×25mm
                tube sticker printing, numeric bench result entry, in-lab letterhead calibration, and
                WhatsApp report dispatch.
              </p>
            </ScrollReveal>
          </div>
        </Container>
      </div>

      {/* Desktop Full-Viewport (100vw × 100svh) Unboxed Pinned Cinema */}
      <div ref={runwayRef} className="hidden lg:block relative h-[440vh]">
        <div className="sticky top-16 h-[calc(100svh-4rem)] w-full overflow-hidden bg-[#09111B]">
          <ScrollScrubCinema
            frameUrls={CINEMA_SEQUENCE_FRAMES}
            scrollProgress={scrollYProgress}
            pureOpticalMode
            paperLayer={
              <Image
                src={CINEMA_SEQUENCE_FRAMES[0]}
                alt="Phlebotomist preparing patient forearm for blood sample draw"
                fill
                priority
                className="object-cover object-center"
                sizes="100vw"
              />
            }
          />

          {!prefersReducedMotion && <SpecimenOverlay scrollProgress={scrollYProgress} />}

          <CinemaHud
            activeAct={activeAct}
            activeActIndex={activeActIndex}
            scrollProgress={scrollYProgress}
            onJumpToAct={jumpToAct}
          />
        </div>
      </div>

      <MobileStoryFeed />
    </section>
  );
}

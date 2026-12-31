'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, PlayCircle } from 'lucide-react';
import { Container } from '@/components/ui/container';
import {
  ParticleTypography,
  SpotlightBeam,
  ThreeDepthPortrait,
} from '@/components/animations';
import { config } from '@/config/site';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitFade = useTransform(scrollYProgress, [0.55, 1], [1, 0.25]);
  const copyTranslateY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[calc(100svh-4rem)] bg-[#09111B] text-[#F4F5F2] overflow-hidden flex items-center"
    >
      {/* Subtle film grain & ambient #17C9B0 spotlight */}
      <div className="film-grain-overlay pointer-events-none absolute inset-0 z-10" />
      <SpotlightBeam className="-top-36 left-1/4 md:-top-24 md:left-1/3" fill="#17C9B0" />

      {/* Full-Viewport 2.5D Three.js American Pathologist Key Art */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: portraitFade }}
        className="absolute inset-0 z-0"
      >
        <ThreeDepthPortrait
          imageSrc="/images/american-pathologist-hero.jpg"
          alt="American female clinical pathologist holding micropipette and blood vacutainer tube"
          scrollProgress={scrollYProgress}
          className="w-full h-full"
          priority
        />

        {/* Multi-directional obsidian scrims melt portrait organically behind left typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09111B] via-[#09111B]/85 lg:via-[#09111B]/52 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09111B] via-transparent to-[#09111B]/55" />
      </motion.div>

      {/* Above-the-Fold Left Typography & Primary Conversion Column */}
      <Container className="relative z-20 py-10 sm:py-12 lg:py-16">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: copyTranslateY }}
          className="max-w-xl space-y-5"
        >
          {/* Compact Interactive Pathiq Particle Emblem */}
          <div className="space-y-1.5">
            <ParticleTypography
              text="PATHIQ"
              className="h-[68px] sm:h-[84px] w-[240px] sm:w-[300px] -ml-2"
              density={3}
            />
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#17C9B0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#17C9B0]" />
              <span>Built for 1–3 Person Standalone Labs</span>
            </div>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold tracking-tight leading-[1.05] text-[#F4F5F2]">
            Your lab deserves{' '}
            <span className="text-gradient-teal block sm:inline">better than paper.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg">
            Move from handwritten registers to calibrated diagnostic printouts, 50×25mm tube
            labels, outsourced test merging, referring doctors, and daily cash/UPI &amp; lab expense
            tracking — without hospital LIMS bloat.
          </p>

          {/* Primary & Secondary CTAs per Marking Brief */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <a
              href="#how-it-works"
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#09111B] bg-[#17C9B0] hover:bg-[#2de0c7] rounded-xl shadow-lg shadow-[#17C9B0]/20 transition-all cursor-pointer"
            >
              <PlayCircle className="w-4.5 h-4.5" />
              <span>See how it works</span>
            </a>

            <a
              href="#pricing"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F4F5F2] bg-[#101D2D]/85 hover:bg-[#152538] border border-[#20344D] backdrop-blur-md rounded-xl transition-all cursor-pointer"
            >
              <span>View pricing</span>
              <ArrowRight className="w-4 h-4 text-[#17C9B0]" />
            </a>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-300">
            <span>Self-serve 14-day free trial</span>
            <span className="text-[#20344D]">•</span>
            <span>Starts at ₹499/mo</span>
            <span className="text-[#20344D]">•</span>
            <a
              href={`${config.appUrl}/signup`}
              className="text-[#17C9B0] hover:underline font-medium"
            >
              Launch your lab workspace →
            </a>
          </div>
        </motion.div>
      </Container>

      {/* Bottom Scroll Hint */}
      <a
        href="#how-it-works"
        aria-label="Scroll to interactive clinical workflow film"
        className="hidden lg:inline-flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full bg-[#101D2D]/70 border border-[#20344D]/80 backdrop-blur-md text-[11px] font-mono uppercase tracking-[0.18em] text-slate-300 hover:text-[#17C9B0] transition-colors"
      >
        <span>Scroll to enter the lab</span>
        <ArrowDown className="w-3.5 h-3.5 text-[#17C9B0]" />
      </a>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/ui/container';
import { ScrollReveal, TextReveal } from '@/components/motion';
import {
  PRODUCT_SHOWCASE_TABS,
  PRODUCT_VIEW_REGISTRY,
  type ProductViewId,
} from './product-showcase-section.constants';

export function ProductShowcaseSection() {
  const [activeId, setActiveId] = useState<ProductViewId>('worklist');
  const prefersReducedMotion = useReducedMotion();

  const activeTab =
    PRODUCT_SHOWCASE_TABS.find((tab) => tab.id === activeId) ?? PRODUCT_SHOWCASE_TABS[0];
  const ActiveComponent = PRODUCT_VIEW_REGISTRY[activeId];

  return (
    <section
      id="product"
      className="py-24 sm:py-28 bg-[#F4F5F2] text-[#0F172A] border-b border-[#E1E4DD]"
    >
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <ScrollReveal direction="down">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.18em] bg-white text-[#0D9488] border border-[#E1E4DD] font-semibold">
              The Actual Workstation
            </span>
          </ScrollReveal>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-[#0F172A]">
            <TextReveal text="Built for Daily Counter Speed." />{' '}
            <span className="text-[#0D9488] block sm:inline">
              Explore Every Screen Inside LabOS.
            </span>
          </h2>

          <ScrollReveal direction="up" delay={0.12}>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              Every module below mirrors the live Pathiq workstation routes — from walk-in
              accession intake to outsourced test merging and letterhead calibration.
            </p>
          </ScrollReveal>
        </div>

        {/* Morphing Apple/Linear Tab Selector */}
        <div className="max-w-5xl mx-auto mb-6 flex flex-wrap items-center justify-center gap-1.5">
          {PRODUCT_SHOWCASE_TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`relative min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isActive ? 'text-[#F4F5F2]' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'product-showcase-tab'}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#101D2D] shadow-xs"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Realistic Browser Window Frame */}
        <div className="max-w-5xl mx-auto rounded-2xl border border-[#D8DCD3] bg-white shadow-xl shadow-slate-900/5 overflow-hidden">
          <div className="px-4 sm:px-6 py-3.5 bg-[#F9FAF8] border-b border-[#E1E4DD] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="ml-2 font-mono text-[11px] font-medium text-[#475569]">
                app.pathiq.in{activeTab.route}
              </span>
            </div>
            <p className="text-xs text-[#475569]">{activeTab.caption}</p>
          </div>

          <div key={activeId} className="p-4 sm:p-6 animate-tab-fade bg-white">
            <ActiveComponent />
          </div>
        </div>
      </Container>
    </section>
  );
}

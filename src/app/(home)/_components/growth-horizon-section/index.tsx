'use client';

import { Building2, CheckCircle2, Compass } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { ScrollReveal, TextReveal } from '@/components/motion';

const LIVE_FOUNDATIONS = [
  'Single-location lab tenancy with clean data isolation',
  'Role-based access for Owner, Pathologist, Technician & Phlebotomist',
  '50×25mm tube label printing, custom panels & in-lab stationery margin calibration',
  'Daily billing invoices, expense tracking, outsourced tests & referring doctors',
] as const;

const FUTURE_HORIZON = [
  'Per-bench sample barcode tracking & multi-branch consolidation (Phase 3 Roadmap)',
  'Direct HL7 / ASTM analyzer interfacing as volume scales (Phase 3 Roadmap)',
  'Automated test-level reagent cost analytics & cloud WhatsApp background dispatch',
] as const;

export function GrowthHorizonSection() {
  return (
    <section className="py-24 bg-[#F4F5F2] text-[#0F172A] border-b border-[#E1E4DD]">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <ScrollReveal direction="down">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.18em] bg-white text-[#0D9488] border border-[#E1E4DD] font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Scale Without Re-Platforming</span>
            </span>
          </ScrollReveal>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            <TextReveal text="Start with One Center." />{' '}
            <span className="text-[#0D9488] block sm:inline">Grow on the Same Foundation.</span>
          </h2>

          <ScrollReveal direction="up" delay={0.12}>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              Built today for standalone 10–50 sample/day laboratories, on a multi-tenant foundation
              architected so you do not have to throw away your software as your practice expands.
            </p>
          </ScrollReveal>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Built & Available Today */}
          <div className="rounded-2xl bg-white border border-[#E1E4DD] p-7 sm:p-8 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#E6F8F5] text-[#0D9488] border border-[#B8EFE6]">
                Available Today
              </span>
              <span className="text-xs font-mono text-[#475569]">Phase 1 &amp; 2 Core</span>
            </div>

            <h3 className="font-display text-xl font-bold text-[#0F172A]">
              Standalone Lab Operating Core
            </h3>

            <ul className="space-y-3 text-sm text-[#334155]">
              {LIVE_FOUNDATIONS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#0D9488] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Explicit Future Ambition */}
          <div className="rounded-2xl bg-[#101D2D] text-[#F4F5F2] border border-[#20344D] p-7 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#152538] text-[#17C9B0] border border-[#20344D]">
                Future Roadmap
              </span>
              <span className="text-xs font-mono text-slate-400">Planned Expansion</span>
            </div>

            <h3 className="font-display text-xl font-bold text-[#F4F5F2]">
              Multi-Branch &amp; Instrument Ambition
            </h3>

            <ul className="space-y-3 text-sm text-slate-300">
              {FUTURE_HORIZON.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Compass className="w-4.5 h-4.5 text-[#17C9B0] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

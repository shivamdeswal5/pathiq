'use client';

import { useState } from 'react';
import { ArrowRight, Calculator, Clock, Receipt, ShieldAlert, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { ScrollReveal, TextReveal } from '@/components/motion';
import { CursorSpotlight } from '@/components/animations';
import { config } from '@/config/site';
import { formatInr, getRecommendedPlanForVolume } from '@/lib/pricing';

const ROI_ASSUMPTIONS = {
  hoursPerSample: 0.08,
  stationerySavingsPerSampleInr: 4.5,
  leakagePreventedPerSampleInr: 12,
  daysPerMonth: 30,
  defaultSamplesPerDay: 30,
} as const;

export function RoiCalculator() {
  const [samplesPerDay, setSamplesPerDay] = useState<number>(
    ROI_ASSUMPTIONS.defaultSamplesPerDay,
  );

  const hoursSavedPerDay = (samplesPerDay * ROI_ASSUMPTIONS.hoursPerSample).toFixed(1);
  const monthlyStationerySaved = Math.round(
    samplesPerDay *
      ROI_ASSUMPTIONS.stationerySavingsPerSampleInr *
      ROI_ASSUMPTIONS.daysPerMonth,
  );
  const monthlyLeakagePrevented = Math.round(
    samplesPerDay *
      ROI_ASSUMPTIONS.leakagePreventedPerSampleInr *
      ROI_ASSUMPTIONS.daysPerMonth,
  );
  const totalMonthlyBenefit = monthlyStationerySaved + monthlyLeakagePrevented;
  const recommendedPlan = getRecommendedPlanForVolume(samplesPerDay);
  const netRoiMultiplier = Math.round(totalMonthlyBenefit / recommendedPlan.monthlyPrice);

  return (
    <section
      id="roi-calculator"
      className="py-24 bg-[#101D2D] text-[#F4F5F2] relative overflow-hidden border-b border-[#20344D]"
    >
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <ScrollReveal direction="down">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-[0.18em] bg-[#152538] text-[#17C9B0] border border-[#20344D]">
              <Calculator className="w-3.5 h-3.5" />
              <span>Illustrative Cost Estimator</span>
            </span>
          </ScrollReveal>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            <TextReveal text="Estimate Time Reclaimed" />{' '}
            <span className="text-gradient-teal block sm:inline">at Your Daily Sample Volume.</span>
          </h2>

          <ScrollReveal direction="up" delay={0.12}>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Model illustrative monthly stationery and billing efficiency against transparent flat
              subscription pricing.
            </p>
          </ScrollReveal>
        </div>

        <div className="max-w-4xl mx-auto rounded-3xl bg-[#0B1522] border border-[#20344D] p-6 sm:p-10 shadow-2xl relative z-10 overflow-hidden">
          <CursorSpotlight size={300} />

          <div className="relative z-10 space-y-4 pb-8 border-b border-[#20344D]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <label htmlFor="sample-slider" className="text-sm font-semibold text-[#F4F5F2]">
                  Average Daily Patient / Sample Volume:
                </label>
                <p className="text-xs text-slate-400">Typical standalone lab: 10–50 samples/day</p>
              </div>
              <div className="flex items-center gap-2 bg-[#101D2D] px-4 py-2 rounded-xl border border-[#17C9B0]/40">
                <span className="text-2xl font-black font-mono text-[#17C9B0] tabular-nums">
                  {samplesPerDay}
                </span>
                <span className="text-xs font-mono text-slate-400 uppercase">samples / day</span>
              </div>
            </div>

            <input
              id="sample-slider"
              type="range"
              min="10"
              max="100"
              step="5"
              value={samplesPerDay}
              onChange={(event) => setSamplesPerDay(Number(event.target.value))}
              className="w-full h-2.5 bg-[#152538] rounded-lg appearance-none cursor-pointer accent-[#17C9B0] focus:outline-none"
            />

            <div className="flex justify-between text-xs font-mono text-slate-400">
              <span>10 (Starter)</span>
              <span>30 (Standalone)</span>
              <span>60 (Growth)</span>
              <span>100+ (Scale)</span>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 py-8">
            <div className="p-5 rounded-2xl bg-[#101D2D]/80 border border-[#20344D] space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#152538] text-[#17C9B0] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <p className="text-xs text-slate-400 font-medium">Estimated Time Reclaimed</p>
              <p className="text-3xl font-extrabold font-mono text-[#F4F5F2] tabular-nums">
                {hoursSavedPerDay}{' '}
                <span className="text-sm font-sans font-normal text-slate-400">hrs/day</span>
              </p>
              <p className="text-xs text-slate-400 leading-snug">
                Assumes ~5 min saved per accession on manual typing &amp; formatting.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#101D2D]/80 border border-[#20344D] space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#152538] text-[#17C9B0] flex items-center justify-center">
                <Receipt className="w-4 h-4" />
              </div>
              <p className="text-xs text-slate-400 font-medium">Stationery &amp; WhatsApp PDF</p>
              <p className="text-3xl font-extrabold font-mono text-[#17C9B0] tabular-nums">
                {formatInr(monthlyStationerySaved)}{' '}
                <span className="text-sm font-sans font-normal text-slate-400">/mo</span>
              </p>
              <p className="text-xs text-slate-400 leading-snug">
                Illustrative ₹4.50/sample print &amp; paper reduction with digital dispatch.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#101D2D]/80 border border-[#20344D] space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#152538] text-[#17C9B0] flex items-center justify-center">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <p className="text-xs text-slate-400 font-medium">Billing Leakage Guarded</p>
              <p className="text-3xl font-extrabold font-mono text-[#F4F5F2] tabular-nums">
                {formatInr(monthlyLeakagePrevented)}{' '}
                <span className="text-sm font-sans font-normal text-slate-400">/mo</span>
              </p>
              <p className="text-xs text-slate-400 leading-snug">
                Illustrative ₹12/sample benchmark from unbilled tests &amp; ledger errors.
              </p>
            </div>
          </div>

          <div className="relative z-10 p-6 rounded-2xl bg-[#152538]/90 border border-[#17C9B0]/35 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left space-y-1">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <Sparkles className="w-4 h-4 text-[#17C9B0]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#17C9B0]">
                  Illustrative Monthly Impact • {recommendedPlan.name}
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#F4F5F2] tabular-nums">
                {formatInr(totalMonthlyBenefit)}{' '}
                <span className="text-sm font-normal text-slate-400">estimated/month</span>
              </p>
              <p className="text-xs text-slate-300">
                Compared to {recommendedPlan.name} at {formatInr(recommendedPlan.monthlyPrice)}
                /month ({netRoiMultiplier}× modeled ratio)
              </p>
            </div>

            <a
              href={`${config.appUrl}/signup?plan=${recommendedPlan.slug}`}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-[#101D2D] bg-[#17C9B0] hover:bg-[#2be0c6] transition-all text-sm whitespace-nowrap cursor-pointer shrink-0"
            >
              <span>Start 14-Day Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

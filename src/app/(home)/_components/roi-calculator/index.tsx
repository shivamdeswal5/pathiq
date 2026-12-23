'use client';

import { useState } from 'react';
import { ArrowRight, Calculator, Clock, Receipt, ShieldAlert, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { ScrollReveal, TextReveal } from '@/components/motion';
import { CursorSpotlight } from '@/components/animations';
import { config } from '@/config/site';
import { formatInr } from '@/lib/pricing';
import { EstimateCard } from './_components/estimate-card';
import { estimateSavings } from './estimate-savings';

const DEFAULT_SAMPLES_PER_DAY = 30;

export function RoiCalculator() {
  const [samplesPerDay, setSamplesPerDay] = useState(DEFAULT_SAMPLES_PER_DAY);

  const { hoursPerDay, stationeryInr, leakageInr, totalInr, plan, planMultiple } = estimateSavings(samplesPerDay);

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
            <EstimateCard
              icon={Clock}
              label="Estimated Time Reclaimed"
              value={hoursPerDay}
              unit="hrs/day"
              note="Assumes ~5 min saved per accession on manual typing & formatting."
            />
            <EstimateCard
              icon={Receipt}
              label="Stationery & WhatsApp PDF"
              value={formatInr(stationeryInr)}
              unit="/mo"
              note="Illustrative ₹4.50/sample print & paper reduction with digital dispatch."
              isHighlighted
            />
            <EstimateCard
              icon={ShieldAlert}
              label="Billing Leakage Guarded"
              value={formatInr(leakageInr)}
              unit="/mo"
              note="Illustrative ₹12/sample benchmark from unbilled tests & ledger errors."
            />
          </div>

          <div className="relative z-10 p-6 rounded-2xl bg-[#152538]/90 border border-[#17C9B0]/35 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left space-y-1">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <Sparkles className="w-4 h-4 text-[#17C9B0]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#17C9B0]">
                  Illustrative Monthly Impact • {plan.name}
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#F4F5F2] tabular-nums">
                {formatInr(totalInr)}{' '}
                <span className="text-sm font-normal text-slate-400">estimated/month</span>
              </p>
              <p className="text-xs text-slate-300">
                Compared to {plan.name} at {formatInr(plan.monthlyPrice)}
                /month ({planMultiple}× modeled ratio)
              </p>
            </div>

            <a
              href={`${config.appUrl}/signup?plan=${plan.slug}`}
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

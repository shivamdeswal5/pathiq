'use client';

import { BarChart3, Lightbulb, TrendingUp } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { CursorSpotlight } from '@/components/animations';
import { ScrollReveal, TextReveal } from '@/components/motion';
import {
  BI_ILLUSTRATIVE_KPIS,
  BI_LEDGER_FLOWS,
} from './business-intelligence-section.constants';

export function BusinessIntelligenceSection() {
  return (
    <section
      id="economics"
      className="py-24 bg-[#101D2D] text-[#F4F5F2] relative overflow-hidden border-b border-[#20344D]"
    >
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <ScrollReveal direction="down">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.18em] bg-[#152538] text-[#17C9B0] border border-[#20344D]">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Counter Finance &amp; Outflows</span>
            </span>
          </ScrollReveal>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            <TextReveal text="See Your Revenue, Expenses" />{' '}
            <span className="text-gradient-teal block sm:inline">&amp; Collections Clearly.</span>
          </h2>

          <ScrollReveal direction="up" delay={0.12}>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Track patient invoices, daily UPI vs. cash drawers, outsourced reference lab fees,
              doctor referral ledgers, and operational lab expenses inside one financial console.
            </p>
          </ScrollReveal>
        </div>

        <div className="max-w-5xl mx-auto rounded-3xl border border-[#20344D] bg-[#0B1522] p-5 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
          <CursorSpotlight size={340} />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#20344D]">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <TrendingUp className="w-4 h-4 text-[#17C9B0]" />
              <span>Billing, Expense Outflows &amp; Financial Summary (/billing)</span>
            </div>
            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#152538] text-slate-400 border border-[#20344D]">
              Illustrative Sample Ledger
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {BI_ILLUSTRATIVE_KPIS.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-[#20344D] bg-[#101D2D]/90 p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    {kpi.label}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#152538] text-[#17C9B0] border border-[#20344D]">
                    {kpi.badge}
                  </span>
                </div>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#F4F5F2] tabular-nums">
                  {kpi.value}
                </p>
                <p className="text-xs text-slate-400 leading-snug">{kpi.detail}</p>
              </div>
            ))}
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-7 rounded-2xl border border-[#20344D] bg-[#101D2D]/80 p-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Connected Financial Modules
              </p>
              <div className="divide-y divide-[#20344D]">
                {BI_LEDGER_FLOWS.map((row) => (
                  <div
                    key={row.module}
                    className="py-3 first:pt-1 last:pb-1 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#F4F5F2]">
                        {row.title}{' '}
                        <span className="font-mono text-[11px] text-slate-400">({row.module})</span>
                      </p>
                      <p className="text-slate-400 text-[11px]">{row.note}</p>
                    </div>
                    <div className="text-right font-mono">
                      <p className="text-[#17C9B0] font-bold">{row.amount}</p>
                      <p className="text-[11px] text-slate-400">{row.scope}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#17C9B0]/35 bg-[#152538]/80 p-5 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#17C9B0]">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Outsourced Wholesale + Phase 2 Roadmap</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#F4F5F2]">
                  Track real lab outflows instead of notebooks
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Replace scattered paper expense registers with structured billing, outsourced lab
                  cost tracking, and upcoming reagent-level unit margin analytics in Phase 2.
                </p>
              </div>
              <div className="pt-3 border-t border-[#20344D] text-[11px] font-mono text-slate-300 flex items-center justify-between">
                <span>Counter Cash + UPI + Expenses</span>
                <span className="text-[#17C9B0]">1 Unified Ledger</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

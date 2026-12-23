'use client';

import { ArrowRight, CheckCircle2, PlayCircle } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { ScrollReveal } from '@/components/motion';
import { config } from '@/config/site';

export function CtaSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#101D2D] text-[#F4F5F2] border-b border-[#20344D] relative overflow-hidden">
      <Container size="narrow">
        <ScrollReveal direction="up">
          <div className="rounded-3xl p-8 sm:p-14 bg-[#0B1522] border border-[#20344D] shadow-2xl text-center space-y-6 relative z-10">
            <div className="space-y-4 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.18em] bg-[#152538] text-[#17C9B0] border border-[#20344D]">
                14-Day Free Trial • No Card Required
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Replace Paper Registers{' '}
                <span className="text-gradient-teal">Without Hospital LIMS Overhead.</span>
              </h2>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mx-auto">
                Start your self-serve trial today or walk through your lab&apos;s panels and
                letterhead layout directly with our team.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <a
                href={`${config.appUrl}/signup`}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm sm:text-base font-semibold text-[#101D2D] bg-[#17C9B0] hover:bg-[#2be0c6] rounded-xl shadow-lg shadow-[#17C9B0]/15 transition-all cursor-pointer"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowRight className="w-4.5 h-4.5" />
              </a>

              <a
                href="#how-it-works"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F4F5F2] bg-[#152538] hover:bg-[#1b2f47] border border-[#20344D] rounded-xl transition-all cursor-pointer"
              >
                <PlayCircle className="w-4.5 h-4.5 text-[#17C9B0]" />
                <span>See how it works</span>
              </a>

              <a
                href={config.getWhatsAppUrl(
                  'Hi, I want to walk through Pathiq LabOS for my diagnostic lab',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-slate-200 hover:text-[#17C9B0] transition-colors"
              >
                <WhatsAppIcon size={18} className="text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-400 font-medium border-t border-[#20344D]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#17C9B0]" />
                <span>Self-serve setup in under 1 day</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#17C9B0]" />
                <span>Works in any modern browser</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#17C9B0]" />
                <span>GST Rule 46 invoicing</span>
              </span>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}

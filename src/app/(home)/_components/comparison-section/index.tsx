'use client';

import { Check, Minus, Sparkles, X } from 'lucide-react';
import { Container } from '@/components/ui/container';

const COMPARISON_ROWS = [
  {
    feature: 'Thermal Barcode Stickers (50×25mm)',
    paper: 'Manual tape & marker pen (mix-up risk)',
    hospitalEhr: 'Complex printer drivers required',
    pathiq: 'Built-in Code-128 browser sticker print',
  },
  {
    feature: 'Local Offset Letterhead Printing',
    paper: 'Handwritten / manual Word adjustment',
    hospitalEhr: 'Fixed templates; text overlaps artwork',
    pathiq: 'Millimeter margin calibration for in-lab print',
  },
  {
    feature: 'Staff Title Flexibility',
    paper: 'Unstandardized',
    hospitalEhr: 'Often forces "Dr." prefix',
    pathiq: 'Customizable owner, technician & MD titles',
  },
  {
    feature: 'WhatsApp Report Dispatch',
    paper: 'Manual photo of paper report',
    hospitalEhr: 'Paid SMS gateway add-ons',
    pathiq: '1-Click WhatsApp report link + QR portal',
  },
  {
    feature: 'Referring Doctor Ledger',
    paper: 'Pocket diary (manual tallying)',
    hospitalEhr: 'Separate enterprise accounting add-on',
    pathiq: 'Built-in referral ledger with manual settlement',
  },
  {
    feature: 'Onboarding & Setup',
    paper: 'N/A',
    hospitalEhr: '2–4 weeks with on-site IT team',
    pathiq: 'Self-serve onboarding in under 1 day',
  },
  {
    feature: 'Published Pricing',
    paper: 'Hidden cost of errors & time',
    hospitalEhr: 'Quote-only annual AMC contracts',
    pathiq: 'Flat published pricing from ₹499 / month',
  },
] as const;

export function Comparison() {
  return (
    <section
      id="comparison"
      className="py-20 bg-[#F4F5F2] text-[#0F172A] border-b border-[#E1E4DD]"
    >
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.18em] bg-white text-[#0D9488] border border-[#E1E4DD] font-semibold">
            Built for Standalone Labs
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Designed From Scratch for Independent Labs.{' '}
            <span className="text-[#0D9488] block sm:inline">
              Not a Downsized Hospital System.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto">
            Compare Pathiq LabOS against paper registers and legacy enterprise hospital software.
          </p>
        </div>

        <div className="overflow-x-auto border border-[#D8DCD3] rounded-2xl shadow-xs bg-white">
          <table className="w-full text-left border-collapse min-w-[650px] text-sm">
            <thead>
              <tr className="bg-[#F9FAF8] border-b border-[#E1E4DD] font-bold text-[#334155]">
                <th className="py-4 px-5 w-1/4 text-sm">Capability</th>
                <th className="py-4 px-5 w-1/4 text-sm">Paper Registers</th>
                <th className="py-4 px-5 w-1/4 text-sm">Legacy Hospital LIS</th>
                <th className="py-4 px-5 w-1/4 bg-[#101D2D] text-[#F4F5F2] font-extrabold text-sm">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#17C9B0]" />
                    <span>Pathiq LabOS</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E4DD] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-[#F9FAF8] transition-colors">
                  <td className="py-4 px-5 font-semibold text-[#0F172A]">{row.feature}</td>
                  <td className="py-4 px-5 text-[#475569]">
                    <div className="flex items-start gap-2">
                      <X className="w-4.5 h-4.5 text-rose-600 shrink-0 mt-0.5" />
                      <span>{row.paper}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-[#475569]">
                    <div className="flex items-start gap-2">
                      <Minus className="w-4.5 h-4.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{row.hospitalEhr}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 font-semibold text-[#F4F5F2] bg-[#101D2D]/95 border-t border-[#20344D]">
                    <div className="flex items-start gap-2">
                      <Check className="w-4.5 h-4.5 text-[#17C9B0] shrink-0 mt-0.5" />
                      <span>{row.pathiq}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}

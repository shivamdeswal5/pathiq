import { Shield, QrCode, FileText } from 'lucide-react';

export function ContinuityBanner() {
  return (
    <div className="mt-12 p-6 rounded-2xl border border-[#D8DCD3] bg-white flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#475569] shadow-2xs">
      <div className="flex items-start gap-3.5">
        <Shield className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-display font-bold text-[#0F172A] text-base sm:text-lg">
            72-Hour Clinical Continuity Guarantee
          </div>
          <p className="text-[#475569] max-w-2xl leading-relaxed text-sm">
            If your subscription renewal is delayed, existing patient worklists, historical
            reports, and printing remain accessible during the clinical grace window so patient
            care is never interrupted.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-[#0F172A] font-mono text-xs shrink-0">
        <span className="flex items-center gap-1 font-semibold">
          <QrCode className="w-4 h-4 text-[#0D9488]" /> UPI (PhonePe, GPay, Paytm)
        </span>
        <span>• NetBanking</span>
        <span className="flex items-center gap-1 font-semibold">
          <FileText className="w-4 h-4 text-[#0D9488]" /> GST Rule 46 Invoices
        </span>
      </div>
    </div>
  );
}

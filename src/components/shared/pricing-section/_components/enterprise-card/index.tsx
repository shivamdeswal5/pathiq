import Link from 'next/link';
import { Building2, MessageCircle, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { config } from '@/config/site';

export function EnterpriseCard() {
  return (
    <div className="mt-10 rounded-2xl border border-[#20344D] bg-[#101D2D] text-[#F4F5F2] p-6 sm:p-8 shadow-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#152538] text-[#17C9B0] border border-[#20344D] text-xs font-mono font-semibold">
            <Building2 className="w-4 h-4" />
            <span>High-Volume Centers &amp; Multi-Counter Setups</span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F4F5F2]">
            Need Custom Onboarding or Higher Monthly Sample Limits?
          </h3>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            For diagnostic centers needing guided panel template setup, historical reference range
            migration, or offline bank UTR activation with GST Rule 46 invoicing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-200">
            <div className="flex items-center gap-2.5">
              <Check className="w-4.5 h-4.5 text-[#17C9B0] shrink-0" />
              <span>Guided Lab &amp; Staff Provisioning</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Check className="w-4.5 h-4.5 text-[#17C9B0] shrink-0" />
              <span>Custom Panel &amp; Reference Range Setup</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Check className="w-4.5 h-4.5 text-[#17C9B0] shrink-0" />
              <span>Pre-Printed Letterhead Calibration</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Check className="w-4.5 h-4.5 text-[#17C9B0] shrink-0" />
              <span>Direct WhatsApp &amp; UTR Bank Activation</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-3.5 justify-center items-stretch sm:items-start lg:items-end">
          <Link
            href="/contact?plan=enterprise"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-[#101D2D] bg-[#17C9B0] hover:bg-[#2be0c6] transition-all shadow-md"
          >
            <span>Request Custom Setup</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href={config.getWhatsAppUrl(
              'Hi, I run a diagnostic center and want to discuss onboarding on Pathiq',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#F4F5F2] bg-[#152538] hover:bg-[#1b2f47] border border-[#20344D] transition-all"
          >
            <MessageCircle className="w-4.5 h-4.5 text-[#25D366]" />
            <span>Chat on WhatsApp</span>
          </a>

          <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-1 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-[#17C9B0]" />
            <span>Bank UTR Activation Supported</span>
          </div>
        </div>
      </div>
    </div>
  );
}

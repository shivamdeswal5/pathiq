export interface BillingToggleProps {
  isAnnual: boolean;
  onChange: (isAnnual: boolean) => void;
}

export function BillingToggle({ isAnnual, onChange }: BillingToggleProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
      <div className="inline-flex items-center p-1.5 bg-white rounded-xl border border-[#E1E4DD]">
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
            !isAnnual
              ? 'bg-[#101D2D] text-[#F4F5F2] shadow-xs'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          Monthly Billing
        </button>
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
            isAnnual
              ? 'bg-[#101D2D] text-[#F4F5F2] shadow-xs'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          <span>Annual Billing</span>
          <span className="text-[10px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-[#17C9B0]/20 text-[#17C9B0]">
            2 Mo Free
          </span>
        </button>
      </div>
      <span className="text-xs font-mono text-[#475569]">
        Billed in INR (₹) • GST Tax Invoices Included
      </span>
    </div>
  );
}

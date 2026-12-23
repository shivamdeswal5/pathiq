import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { config } from '@/config/site';
import { formatInr, type PlanData } from '@/lib/pricing';

export type { PlanData };

export interface PlanCardProps {
  plan: PlanData;
  isAnnual: boolean;
}

export function PlanCard({ plan, isAnnual }: PlanCardProps) {
  const price = isAnnual ? Math.round(plan.yearlyPrice / 12) : plan.monthlyPrice;
  const billedInfo = isAnnual
    ? `Billed annually (${formatInr(plan.yearlyPrice)}/yr)`
    : 'Billed monthly';

  const signupHref = `${config.appUrl}/signup?plan=${plan.slug}&billing=${isAnnual ? 'YEARLY' : 'MONTHLY'}`;

  const cardContent = (
    <>
      <div className="space-y-6">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">{plan.name}</h3>
          <p className="text-sm text-[#475569] mt-1.5 min-h-[40px] leading-relaxed">
            {plan.tagline}
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl sm:text-5xl font-black text-[#0F172A] tracking-tight tabular-nums">
              {formatInr(price)}
            </span>
            <span className="text-sm sm:text-base text-[#475569] font-medium">/ month</span>
          </div>
          <div className="text-xs sm:text-sm text-[#0D9488] font-mono font-medium">
            {billedInfo}
          </div>
        </div>

        <div className="pt-4 border-t border-[#E1E4DD] space-y-2.5">
          <span className="text-xs font-mono uppercase tracking-wider text-[#475569] font-bold block">
            Included Capabilities:
          </span>
          {plan.features.map((feat) => (
            <div key={feat} className="flex items-start gap-2.5 text-sm text-[#334155]">
              <Check className="w-4.5 h-4.5 text-[#0D9488] shrink-0 mt-0.5" />
              <span className="leading-snug">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-8">
        <a
          href={signupHref}
          className={`min-h-[44px] w-full py-3.5 px-5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer ${
            plan.popular
              ? 'bg-[#101D2D] hover:bg-[#152538] text-[#F4F5F2] shadow-md'
              : 'bg-[#F4F5F2] hover:bg-[#E7EAE3] text-[#0F172A] border border-[#D8DCD3]'
          }`}
        >
          <span>Start 14-Day Free Trial</span>
          <ArrowRight className="w-4 h-4 text-[#17C9B0]" />
        </a>
      </div>
    </>
  );

  if (plan.popular) {
    return (
      <div className="relative p-[2px] rounded-2xl bg-gradient-to-b from-[#17C9B0] to-[#101D2D] shadow-xl md:-translate-y-2 transition-all duration-300 flex flex-col">
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#101D2D] text-[#17C9B0] border border-[#17C9B0]/40 text-[11px] font-mono font-bold tracking-wider uppercase shadow-md flex items-center gap-1.5 whitespace-nowrap z-10">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Recommended for Standalone Labs</span>
        </div>
        <div className="rounded-[14px] bg-white p-6 sm:p-7 flex flex-col justify-between h-full">
          {cardContent}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 bg-white border border-[#E1E4DD] shadow-xs hover:border-[#0D9488]/60 hover:shadow-md">
      {cardContent}
    </div>
  );
}

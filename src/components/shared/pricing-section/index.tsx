'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/container';
import { PRICING_PLANS } from '@/lib/pricing';
import { BillingToggle } from './_components/billing-toggle';
import { PlanCard } from './_components/plan-card';
import { EnterpriseCard } from './_components/enterprise-card';
import { ContinuityBanner } from './_components/continuity-banner';
import { FeatureMatrix } from './_components/feature-matrix';

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section
      id="pricing"
      className="py-20 sm:py-24 bg-[#F4F5F2] text-[#0F172A] border-b border-[#E1E4DD]"
    >
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.18em] bg-white text-[#0D9488] border border-[#E1E4DD] font-semibold">
            Transparent Flat Pricing
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Simple, Published Pricing for{' '}
            <span className="text-[#0D9488] block sm:inline">Your Diagnostic Lab.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto">
            No quote-only sales calls. Start with a 14-day free trial and upgrade transparently
            via UPI or NetBanking.
          </p>

          <BillingToggle isAnnual={isAnnual} onChange={setIsAnnual} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch pt-4">
          {PRICING_PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} isAnnual={isAnnual} />
          ))}
        </div>

        <EnterpriseCard />
        <ContinuityBanner />
        <FeatureMatrix />
      </Container>
    </section>
  );
}

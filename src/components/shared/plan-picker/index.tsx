'use client';

import { useId, useState } from 'react';
import { formatRupees, PLANS, WORKING_DAYS } from '@/lib/pricing';
import { PlanCard } from './_components/plan-card';
import { TubeSlider } from './_components/tube-slider';

/** Samples a day. The steps grow, because most labs are at the small end. */
const STEPS = [5, 10, 15, 20, 30, 40, 50, 60, 70, 80, 100, 150, 200, 250, 300, 350, 400] as const;
const PERIODS = [
  { label: 'Pay by month', yearly: false },
  { label: 'Pay by year', yearly: true },
] as const;

/** Say how many samples you take, and see which plan fits and what one sample costs. */
export function PlanPicker() {
  const [step, setStep] = useState(STEPS.indexOf(30));
  const [isYearly, setIsYearly] = useState(false);
  const periodName = useId();

  const samplesADay = STEPS[step];
  const samplesAMonth = samplesADay * WORKING_DAYS;
  const fitting = PLANS.find(({ monthlySamples }) => samplesAMonth <= monthlySamples) ?? PLANS[PLANS.length - 1];
  const perSample = (isYearly ? fitting.yearlyPrice / 12 : fitting.monthlyPrice) / samplesAMonth;

  return (
    <div>
      <div className="grid items-end gap-x-[5vw] gap-y-8 lg:grid-cols-[1.5fr_1fr]">
        <TubeSlider steps={STEPS} step={step} onChange={setStep} />
        <p aria-live="polite" className="text-xl">
          <strong className="font-semibold">{fitting.name}</strong> fits you. That is about{' '}
          <strong className="font-semibold">{formatRupees(perSample, 2)} for each sample</strong>.
        </p>
      </div>

      <fieldset className="mt-12 flex w-fit rounded-full bg-muted p-1">
        <legend className="sr-only">How you pay</legend>
        {PERIODS.map(({ label, yearly }) => (
          <label
            key={label}
            className="flex min-h-11 cursor-pointer items-center rounded-full px-5 font-semibold transition-colors has-checked:bg-card has-checked:shadow-sm has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring max-sm:px-4 max-sm:text-base"
          >
            <input type="radio" name={periodName} checked={isYearly === yearly} onChange={() => setIsYearly(yearly)} className="sr-only" />
            {label}
          </label>
        ))}
      </fieldset>

      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {PLANS.map((plan, index) => (
          <PlanCard key={plan.name} plan={plan} previous={PLANS[index - 1]?.name} isYearly={isYearly} isFitting={plan === fitting} />
        ))}
      </ul>
      <p className="mt-4 text-base text-muted-foreground">We count {WORKING_DAYS} working days in a month. In the free days you can use everything, whichever plan you take later.</p>
    </div>
  );
}

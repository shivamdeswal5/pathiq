import type { Metadata } from 'next';
import { DayStep } from './_components/day-step';
import { STEPS } from './how-it-works.constants';

export const metadata: Metadata = {
  title: 'How it works',
  description: 'A working day in the lab with Pathiq: the sample, the results, the signature, the bill and the home visit.',
  alternates: { canonical: '/how-it-works' },
};

export default function HowItWorksPage() {
  return (
    <>
      <div className="px-gutter pt-[clamp(8rem,14vw,12rem)] pb-[clamp(4rem,8vw,7.5rem)]">
        <h1 className="headline max-w-[12ch] text-display">A day in the lab.</h1>
        <p className="mt-6 max-w-[46ch] text-lg text-muted-foreground">You write each thing once. These are pictures of the real app, with made-up patients.</p>
      </div>
      <div className="bg-card">
        {STEPS.map((step) => (
          <DayStep key={step.title} {...step} />
        ))}
      </div>
    </>
  );
}

import type { Metadata } from 'next';
import { PlanPicker } from '@/components/shared/plan-picker';
import { Questions } from '@/components/shared/questions';
import { ButtonLink } from '@/components/ui/button-link';
import { formatRupees, PLANS, TRIAL_DAYS } from '@/lib/pricing';

export const metadata: Metadata = {
  title: 'Pricing',
  description: `Three plans for labs in India, from ${formatRupees(PLANS[0].monthlyPrice)} a month. Free for ${TRIAL_DAYS} days.`,
  alternates: { canonical: '/pricing' },
};

/** What the subscription does in the backend, in days. */
const FREE_DAYS = [
  { when: 'Today', what: 'Open your lab and use everything. We do not ask for a card number.' },
  { when: `Day ${TRIAL_DAYS}`, what: 'Choose a plan. If you need more time to pay, you have three more days.' },
  { when: 'After that', what: 'Without a plan you cannot register new samples. The reports you have still open, print and can be finished.' },
] as const;

export default function PricingPage() {
  return (
    <>
      <div className="px-gutter pt-[clamp(8rem,12vw,11rem)] pb-[clamp(5rem,9vw,8rem)]">
        <h1 className="headline max-w-[14ch] text-title">Pay for the size of your lab.</h1>
        <p className="mt-6 max-w-[48ch] text-lg text-muted-foreground">
          Free for {TRIAL_DAYS} days. No price for setting up, for each report or for each message.
        </p>
        <div className="mt-[clamp(3rem,5vw,5rem)]">
          <h2 className="sr-only">Find your plan</h2>
          <PlanPicker />
        </div>

        <section className="mt-[clamp(5rem,9vw,8rem)]">
          <h2 className="headline text-heading">How the free days work.</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-3">
            {FREE_DAYS.map(({ when, what }) => (
              <li key={when} className="border-t-2 border-primary pt-4">
                <h3 className="text-xl font-semibold">{when}</h3>
                <p className="mt-1 text-muted-foreground">{what}</p>
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-14 max-w-[60ch] text-lg text-muted-foreground">
          These prices are for labs in India. In other countries we set the price together with the first labs, so{' '}
          <ButtonLink href="/contact" variant="quiet" className="inline min-h-0">
            tell us about yours
          </ButtonLink>
          .
        </p>
      </div>
      <Questions />
    </>
  );
}

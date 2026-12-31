import { Check } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button-link';
import { SITE } from '@/config/site';
import { formatRupees, type Plan } from '@/lib/pricing';
import { cn } from '@/lib/utils';

interface PlanCardProps {
  plan: Plan;
  /** The next smaller plan, which this one contains. */
  previous?: string;
  isYearly: boolean;
  isFitting: boolean;
}

export function PlanCard({ plan, previous, isYearly, isFitting }: PlanCardProps) {
  const { name, tagline, monthlyPrice, yearlyPrice, staff, monthlySamples, adds } = plan;
  const quiet = cn('transition-colors', isFitting ? 'text-deep-muted' : 'text-muted-foreground');

  return (
    <li className={cn('flex flex-col rounded-3xl p-7 transition-colors duration-300 lg:p-9', isFitting ? 'bg-deep text-white shadow-lifted' : 'bg-card')}>
      <div className="flex min-h-8 items-center justify-between gap-3">
        <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
        {isFitting && <span className="rounded-full bg-mint px-3 py-1 text-sm font-semibold whitespace-nowrap text-foreground">Fits you</span>}
      </div>
      <p className={cn('mt-1 md:min-h-[3lh] lg:min-h-[2lh]', quiet)}>{tagline}</p>

      <p className="headline mt-6 text-[clamp(3rem,4.6vw,4.5rem)]">{formatRupees(isYearly ? yearlyPrice : monthlyPrice)}</p>
      <p className={cn('mt-2', quiet)}>{isYearly ? 'a year. You pay for 10 months, not 12' : 'a month'}</p>

      <dl className={cn('mt-7 grid grid-cols-2 border-y py-4', isFitting && 'border-white/20')}>
        <div className="flex flex-col-reverse justify-end">
          <dt className={quiet}>people</dt>
          <dd className="text-2xl font-semibold">{staff}</dd>
        </div>
        <div className="flex flex-col-reverse justify-end">
          <dt className={quiet}>samples a month</dt>
          <dd className="text-2xl font-semibold">{monthlySamples.toLocaleString('en-IN')}</dd>
        </div>
      </dl>

      {previous && <p className="mt-6 font-semibold">Everything in {previous}, and</p>}
      <ul className={cn('mb-8 grid gap-3', previous ? 'mt-3' : 'mt-6')}>
        {adds.map((feature) => (
          <li key={feature} className="flex gap-3">
            <Check aria-hidden className={cn('mt-1 size-4.5 shrink-0', isFitting ? 'text-mint' : 'text-primary')} />
            {feature}
          </li>
        ))}
      </ul>

      <ButtonLink
        href={SITE.signUpUrl}
        aria-label={`Start free with ${name}`}
        className={cn('mt-auto justify-center', !isFitting && 'bg-muted hover:bg-border')}
      >
        Start free
      </ButtonLink>
    </li>
  );
}

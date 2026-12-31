export type PlanSlug = 'STARTER' | 'GROWTH' | 'SCALE';

export interface PlanData {
  id: string;
  name: string;
  slug: PlanSlug;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  maxStaff: number;
  maxMonthlySamples: number;
  popular?: boolean;
  features: string[];
}

/** Must say the same as the plans in the backend (labOS-service, seed-default-platform-plans): labs pay for these facts. */
export const PRICING_PLANS: readonly PlanData[] = [
  {
    id: 'starter',
    slug: 'STARTER',
    name: 'Starter Lab',
    tagline: 'For new labs run by one or two people.',
    monthlyPrice: 499,
    yearlyPrice: 4990,
    maxStaff: 2,
    maxMonthlySamples: 500,
    features: [
      'Up to 2 staff accounts',
      'Up to 500 samples a month',
      'Barcode stickers (50×25mm)',
      'Printing on your own letterhead',
      'PDF reports on WhatsApp',
      'Patient bills and payments',
      'Referring doctors, with reports on time',
    ],
  },
  {
    id: 'growth',
    slug: 'GROWTH',
    name: 'Growth Lab',
    tagline: 'For busy labs that work with doctors and send tests out.',
    monthlyPrice: 999,
    yearlyPrice: 9990,
    maxStaff: 6,
    maxMonthlySamples: 2000,
    popular: true,
    features: [
      'Up to 6 staff accounts',
      'Up to 2,000 samples a month',
      'Everything in Starter',
      'Tests sent to other laboratories',
      'Expenses and profit',
    ],
  },
  {
    id: 'scale',
    slug: 'SCALE',
    name: 'Scale Lab',
    tagline: 'For larger labs that also collect samples at home.',
    monthlyPrice: 1999,
    yearlyPrice: 19990,
    maxStaff: 20,
    maxMonthlySamples: 10000,
    features: [
      'Up to 20 staff accounts',
      'Up to 10,000 samples a month',
      'Everything in Growth',
      'Home collections',
      'Priority support',
    ],
  },
] as const;

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatInr(amount: number): string {
  return inrFormatter.format(amount);
}

const WORKING_DAYS_PER_MONTH = 26;

export function getRecommendedPlanForVolume(samplesPerDay: number): PlanData {
  const samplesPerMonth = samplesPerDay * WORKING_DAYS_PER_MONTH;
  return PRICING_PLANS.find((plan) => samplesPerMonth <= plan.maxMonthlySamples) ?? PRICING_PLANS[PRICING_PLANS.length - 1];
}

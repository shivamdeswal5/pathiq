export type PlanSlug = 'STARTER' | 'GROWTH' | 'SCALE';

export interface PlanData {
  id: string;
  name: string;
  slug: PlanSlug;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  maxDailySamplesLabel: string;
  maxDailySamplesCeiling: number;
  popular?: boolean;
  features: string[];
}

export const PRICING_PLANS: readonly PlanData[] = [
  {
    id: 'starter',
    slug: 'STARTER',
    name: 'Starter Lab',
    tagline: 'Ideal for solo biochemists and new labs doing 10–25 samples/day.',
    monthlyPrice: 499,
    yearlyPrice: 4990,
    maxDailySamplesLabel: '25 samples/day',
    maxDailySamplesCeiling: 25,
    features: [
      'Up to 2 Staff / Technician Logins',
      'Up to 600 Monthly Samples',
      '✨ AI Clinical Remarks & WhatsApp Explainer',
      '50×25mm Thermal Barcode Printing',
      'Pre-Printed Letterhead Margin Calibration',
      '1-Click WhatsApp PDF Report Delivery',
      'Daily Front-Desk Cash & Counter Ledger',
    ],
  },
  {
    id: 'growth',
    slug: 'GROWTH',
    name: 'Growth Lab',
    tagline: 'The sweet spot for active standalone labs doing 25–60 samples/day.',
    monthlyPrice: 999,
    yearlyPrice: 9990,
    maxDailySamplesLabel: '60 samples/day',
    maxDailySamplesCeiling: 60,
    popular: true,
    features: [
      'Up to 5 Staff & Phlebotomist Logins',
      'Up to 2,000 Monthly Samples',
      'Everything in Starter Tier',
      '✨ AI Clinical Remarks & WhatsApp Explainer',
      'Doctor Referral Commission Ledger (TDS 194H)',
      'Direct USB / Bluetooth Barcode Scanner Intake',
      'NABL Outsourced Sample Sync Tracking',
      'Multi-Counter Cash Drawers & Reconciliation',
    ],
  },
  {
    id: 'scale',
    slug: 'SCALE',
    name: 'Scale Lab',
    tagline: 'For high-volume centers, home collection networks, or expanding labs.',
    monthlyPrice: 1999,
    yearlyPrice: 19990,
    maxDailySamplesLabel: 'Unlimited samples',
    maxDailySamplesCeiling: Number.POSITIVE_INFINITY,
    features: [
      'Unlimited Staff & Phlebotomist Logins',
      'Unlimited Monthly Sample Accessions',
      'Everything in Growth Tier',
      '✨ Priority AI Engine & Custom Clinical Rules',
      'Home Phlebotomy Booking Workstation',
      'Priority Support Line',
      'Custom Letterhead Offset Calibration Profiles',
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

export function getRecommendedPlanForVolume(samplesPerDay: number): PlanData {
  return (
    PRICING_PLANS.find((plan) => samplesPerDay <= plan.maxDailySamplesCeiling) ??
    PRICING_PLANS[PRICING_PLANS.length - 1]
  );
}

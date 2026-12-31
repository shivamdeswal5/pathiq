export interface Plan {
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  staff: number;
  monthlySamples: number;
  /** What it has more than the plan before it. */
  adds: readonly string[];
}

/** Must say the same as the plans in the backend (labOS-service, seed-default-platform-plans): labs pay for these facts. */
export const PLANS: readonly Plan[] = [
  {
    name: 'Starter', tagline: 'One or two people', monthlyPrice: 499, yearlyPrice: 4990, staff: 2, monthlySamples: 1250,
    adds: [
      'Samples, stickers, results and signing',
      'Printing on your own letterhead, and PDF',
      'The report on the patient’s phone, in English and Hindi',
      'Bills, part payments and money still owed',
      'Your doctors: patients sent, and reports on time',
    ],
  },
  {
    name: 'Growth', tagline: 'A small team that also sends tests out', monthlyPrice: 999, yearlyPrice: 9990, staff: 6, monthlySamples: 2000,
    adds: ['Tests you send to other labs', 'What the lab spends, and the month in numbers'],
  },
  {
    name: 'Scale', tagline: 'A busy lab with home visits', monthlyPrice: 1999, yearlyPrice: 19990, staff: 20, monthlySamples: 10000,
    adds: ['Home visits, from booking to the lab'],
  },
];

export const TRIAL_DAYS = 14;
export const WORKING_DAYS = 25;

export const formatRupees = (amount: number, decimals = 0): string =>
  amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: decimals, maximumFractionDigits: decimals });

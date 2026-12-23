import { formatInr } from '@/lib/pricing';

export interface BiKpiItem {
  label: string;
  value: string;
  badge: string;
  detail: string;
}

export interface LedgerFlowSample {
  module: string;
  title: string;
  scope: string;
  amount: string;
  note: string;
}

export const BI_ILLUSTRATIVE_KPIS: readonly BiKpiItem[] = [
  {
    label: 'Patient Billing (MTD)',
    value: formatInr(148500),
    badge: 'Invoices & UPI',
    detail: 'Gross billed receipts, counter UPI/cash collections, and discounts',
  },
  {
    label: 'Logged Lab Expenses',
    value: formatInr(43800),
    badge: 'Consumables + Rent',
    detail: 'Outsourced wholesale fees, reagent purchases, and monthly lab overheads',
  },
  {
    label: 'Net Lab Cashflow',
    value: formatInr(104700),
    badge: 'Financial Summary',
    detail: 'Live aggregate summary calculated directly from invoices and expenses',
  },
] as const;

export const BI_LEDGER_FLOWS: readonly LedgerFlowSample[] = [
  {
    module: '/billing',
    title: 'Walk-in Counter Invoices & Receipts',
    scope: 'Implemented Core',
    amount: 'Cash / UPI',
    note: 'SAC 999316 GST-exempt receipts linked directly to every accession',
  },
  {
    module: '/referrals?tab=outsourced',
    title: 'Outsourced Reference Lab Fees',
    scope: 'Implemented Core',
    amount: 'Wholesale Track',
    note: 'Tracks B2B reference lab partner charges and merges results cleanly',
  },
  {
    module: '/referrals',
    title: 'Referring Clinician Ledger',
    scope: 'Implemented Core',
    amount: 'Manual Settlement',
    note: 'Neutral record-keeping ledger by clinic without automated payouts',
  },
] as const;

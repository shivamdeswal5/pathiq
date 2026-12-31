import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/legal-page';
import { TRIAL_DAYS } from '@/lib/pricing';

export const metadata: Metadata = {
  title: 'Refunds',
  description: 'How to stop a plan, and when you get your money back.',
  alternates: { canonical: '/refund-policy' },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refunds"
      updated="31 December 2026"
      sections={[
        { title: 'Try first', content: <p>Every lab can use Pathiq free for {TRIAL_DAYS} days, without a card number. Please try your printer and your letterhead in these days.</p> },
        {
          title: 'Money back within 7 days',
          content: <p>If you paid and Pathiq does not work with your sticker printer or your letterhead, tell us within 7 days of the payment. You get the full amount back, the same way you paid.</p>,
        },
        { title: 'How long it takes', content: <p>After we agree, the money is usually with you in 5 to 7 working days.</p> },
        { title: 'Stopping', content: <p>You can stop at any time: write to us, or do not renew. The plan works until the end of the time you paid for.</p> },
      ]}
    />
  );
}

import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/legal-page';
import { TRIAL_DAYS } from '@/lib/pricing';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'What a lab can expect from Pathiq, and what Pathiq expects from a lab.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      updated="31 December 2026"
      sections={[
        {
          title: 'What Pathiq is',
          content: <p>Pathiq is software for the daily work of a diagnostic lab: samples, results, reports, bills and home visits. By opening an account you agree to these terms.</p>,
        },
        {
          title: 'The lab is responsible for its reports',
          content: (
            <p>
              Pathiq does not give medical advice and does not make a diagnosis. The lab checks the normal ranges, the results and who is allowed to sign by law. The person who
              signs is responsible for the report.
            </p>
          ),
        },
        {
          title: 'Free days and payment',
          content: (
            <p>
              The first {TRIAL_DAYS} days are free. After that you pay for a month or a year in advance, in Indian rupees. If a payment is late, everything keeps working for three
              more days. After that you cannot register new samples, but you can still open, finish and print the reports you have.
            </p>
          ),
        },
        {
          title: 'Your account',
          content: <p>Give every person their own sign-in. Tell us at once if someone who should not have access got into your account.</p>,
        },
        { title: 'Law', content: <p>The law of India applies to these terms.</p> },
      ]}
    />
  );
}

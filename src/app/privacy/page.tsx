import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/legal-page';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'Which details Pathiq keeps, for whom, and who can see them.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      updated="31 December 2026"
      sections={[
        {
          title: 'Patients’ details belong to the lab',
          content: (
            <p>
              A lab writes its patients’ names, contact details and results into Pathiq. The lab decides what is written and why. We store and process these details only
              for that lab. If you are a patient and want to see, correct or remove something, please ask the lab that did your test.
            </p>
          ),
        },
        {
          title: 'What we never do',
          content: <p>We do not sell patients’ details, results or the names of doctors, and we do not give them to advertisers, insurers or drug companies.</p>,
        },
        {
          title: 'Who can see a report',
          content: (
            <p>
              People of the lab see what their role needs. A patient’s link opens that patient’s report for 90 days, without a password: anyone who has the link can open it,
              so share it with care. One lab cannot see the records of another.
            </p>
          ),
        },
        {
          title: 'When a lab asks AI for help',
          content: (
            <p>
              A person in the lab can ask for a draft of the remarks on a report. Only then, the results with the patient’s age and sex go to Google’s AI service, without the
              name, phone number or report number. A person reads and changes the draft before signing.
            </p>
          ),
        },
        {
          title: 'When you write to us',
          content: <p>We keep what you type into the contact form to answer you, and to decide in which countries we open next. We do not put it on any mailing list.</p>,
        },
        {
          title: 'This website',
          content: <p>This website sets no cookies and does not track you. The app sets the cookies it needs to keep you signed in.</p>,
        },
      ]}
    />
  );
}

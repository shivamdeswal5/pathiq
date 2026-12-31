'use client';

import { UserCheck, FileText, Layers, Send, Wallet } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { WorkflowHero } from './_components/workflow-hero';
import { WorkflowStage, type WorkflowStageProps } from './_components/workflow-stage';

const stages: WorkflowStageProps[] = [
  {
    stepNumber: '01',
    badge: 'Front-Desk Intake & Billing',
    title: 'Instant Patient Registration & Counter Payment Settlement',
    timeEstimate: 'Avg 20 Seconds',
    problem:
      'Writing patient names, test lists, and payments in paper registers creates front-desk chaos during morning fasting rushes and causes cash discrepancies.',
    solution:
      'Register walk-in or home collection patients in seconds. Pre-configured panels (CBC, LFT, KFT, Lipid) auto-calculate fees, record cash or UPI payments, and generate unique accession UID numbers.',
    highlights: [
      'Instant accession UID serial generation (#ACC-2026-0842)',
      'Patient lookup by mobile number auto-populates demographics',
      'Split counter payments: Cash vs UPI collections tracked per shift',
      'Doctor referral clinic attribution at registration time',
    ],
    icon: UserCheck,
  },
  {
    stepNumber: '02',
    badge: 'Clinical Accuracy',
    title: 'Rapid Numerical Result Entry with Automated Panic Flagging & AI Impression',
    timeEstimate: 'Under 90 Seconds',
    problem:
      'Typing values into unstructured Word files leads to calculation errors, missed life-threatening abnormal levels, and slow typing of clinical impressions.',
    solution:
      'High-speed numerical bench entry matching your paper lab sheets. Automatically flags out-of-range panic values in RED, and drafts 1-click provisional AI clinical remarks for pathologist sign-off.',
    highlights: [
      'Age and gender-stratified biological reference ranges auto-applied',
      'Automated visual flagging: RED for critical panic, AMBER for borderline',
      '✨ AI Clinical Impression Assistant: 1-click clinical remarks drafting for abnormal panels',
      'One-touch normal fill button for high-throughput screening profiles',
    ],
    icon: FileText,
  },
  {
    stepNumber: '03',
    badge: 'Industry First Innovation',
    title: 'Outsourced Reference Lab Tracking & Consolidated Result Merger',
    timeEstimate: 'Zero Duplicate Papers',
    problem:
      'Small labs outsource special tests (Biopsies, Vit D, Hormones) to reference centers (Lal PathLabs, SRL) and are forced to give patients two separate, messy, unbranded sheets.',
    solution:
      'Track outsourced test batches, dispatch dates, and partner lab status. When results arrive, Pathiq merges in-house and reference lab results into ONE single, consolidated, professionally branded patient report.',
    highlights: [
      'Log tests sent to Dr. Lal PathLabs, Metropolis, SRL, or local hubs',
      'Track pending vs received send-out status in real time',
      'Auto-merge reference lab parameters into your final branded patient PDF',
      'Track outsourced partner costs against patient billing to see exact gross margins',
    ],
    icon: Layers,
  },
  {
    stepNumber: '04',
    badge: 'Patient Delight',
    title: 'Certified Pathologist Sign-Off, WhatsApp PDF & a Page Patients Can Read',
    timeEstimate: 'Sub-Second Dispatch',
    problem:
      'Downloading PDFs, manually saving phone contacts, and answering repeated anxious phone calls asking "Report mein kya aaya hai?" wastes hours every evening.',
    solution:
      'Deliver certified reports in 1 click directly to WhatsApp with tamper-proof QR tokens. The patient’s page shows what is outside normal first, in Hindi or English, and directs them to their doctor.',
    highlights: [
      'Direct WhatsApp message link with personalized patient greeting',
      'Results outside normal first, in Hindi or English',
      'Tamper-proof public QR verification token prevents forged report disputes',
      'Drastically cuts down on patient phone calls asking "What does my report mean?"',
    ],
    icon: Send,
  },
  {
    stepNumber: '05',
    badge: 'Commercial Growth',
    title: 'Referring Doctors & the Daily Cash Count',
    timeEstimate: 'Daily Peace of Mind',
    problem:
      'Doctors phone to ask for reports that are late, and cash goes missing between the drawer and the register.',
    solution:
      'See for each doctor which reports are still waiting and which went out on time. At the end of the day, count the cash and see at once whether it matches.',
    highlights: [
      'Every doctor with their clinic, phone and patients this month',
      'Reports not ready and reports on time, for each doctor',
      'Daily cash count: what should be there, what is there, and the difference',
    ],
    icon: Wallet,
  },
];

export function WorkflowSection() {
  return (
    <section className="py-16 sm:py-24 bg-slate-50/50">
      <Container size="narrow">
        <WorkflowHero />

        <div className="space-y-2">
          {stages.map((stage) => (
            <WorkflowStage key={stage.stepNumber} {...stage} />
          ))}
        </div>
      </Container>
    </section>
  );
}

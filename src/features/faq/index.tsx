'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/container';
import { FaqItem } from './_components/faq-item';

const faqsData = [
  {
    q: 'Do I need to buy a specialized barcode printer or scanner?',
    a: 'No. Pathiq prints Code-128 stickers sized for standard 50×25mm thermal rolls directly from your browser (works with TVS LP 46 Neo, TSC, or Zebra printer drivers). Any USB barcode scanner that acts as a keyboard can filter accessions on desktop, while automated bench routing is planned for Phase 3.',
  },
  {
    q: 'Our letterhead is pre-printed at a local offset press. Will test tables overlap our header?',
    a: 'Not at all. Inside Settings, Pathiq lets you set top (10–80mm) and bottom millimeter margins for pre-printed stationery so in-lab browser prints clear your local press header and footer cleanly.',
  },
  {
    q: 'I am a DMLT/BMLT technician running my own lab. Does Pathiq force an MBBS "Dr." prefix?',
    a: 'No. Pathiq is designed with Indian medical reality in mind. In full adherence with NMC and NABL ISO 15189 guidelines, technician and lab owner titles are completely flexible. You are never forced into inaccurate medical prefixes.',
  },
  {
    q: 'How does WhatsApp report delivery work? Do I have to pay per message?',
    a: 'Pathiq supports instant 1-click WhatsApp delivery directly from the test sign-off screen with pre-filled patient greetings and authenticated download links. There are zero hidden per-message SMS costs.',
  },
  {
    q: 'How does the AI Clinical Assistant and Bilingual Explainer work? Is it legally compliant?',
    a: 'Pathiq includes an integrated AI assistant powered by clinical guardrails aligned with Indian medical standards. For pathologists, it analyzes out-of-range parameters to draft provisional differential impressions while keeping final edit and sign-off authority strictly under clinician control. For patients, it generates an easy-to-understand Bilingual Smart Summary (Hindi & English) on their WhatsApp report link, explicitly directing them to consult their treating physician.',
  },
  {
    q: 'What happens when my 14-day free trial ends?',
    a: 'You can upgrade in under 60 seconds using any domestic UPI application (PhonePe, Google Pay, Paytm) or NetBanking. In accordance with our Patient Safety Invariant, if payment is delayed, our 72-hour grace period ensures you can always access, view, and print existing patient reports.',
  },
  {
    q: 'Can we track commissions paid to referring doctors and clinics?',
    a: 'Yes. Pathiq includes a dedicated Doctor Referral Ledger. You can configure individual doctor commission percentages or flat cuts, log referring clinics during patient intake, and generate end-of-month settlement sheets with zero manual calculations and 5% Section 194H TDS withholding.',
  },
  {
    q: 'Can our lab get manual onboarding or custom setup from your team?',
    a: 'Yes. If you run a higher-volume diagnostic center, our administration team can help provision your account, migrate your test panels and biological reference ranges, and activate your subscription directly via official UTR/bank transfer.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-[#F4F5F2] text-[#0F172A] border-b border-[#E1E4DD]">
      <Container size="narrow">
        <div className="text-center mb-14 space-y-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.18em] bg-white text-[#0D9488] border border-[#E1E4DD] font-semibold">
            Frequently Asked Questions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Everything You Need to Know
          </h2>
          <p className="text-base sm:text-lg text-[#475569] max-w-xl mx-auto leading-relaxed">
            Common questions from Indian laboratory owners adopting Pathiq.
          </p>
        </div>

        <div className="space-y-3">
          {faqsData.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from 'next';
import { SITE } from '@/config/site';
import { InquiryForm } from './_components/inquiry-form';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Ask a question, or tell us about your lab and the country you work in.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="grid gap-x-[6vw] gap-y-12 px-gutter pt-[clamp(8rem,14vw,12rem)] pb-[clamp(5rem,11vw,10rem)] md:grid-cols-[1fr_1.3fr]">
      <div>
        <h1 className="headline text-title">Tell us about your lab.</h1>
        <p className="mt-6 max-w-[40ch] text-lg text-muted-foreground">
          Your message goes to the people who build {SITE.name}. If we are not open in your country yet, your answer helps us decide where to go next.
        </p>
        <div className="mt-8 flex flex-col items-start gap-3 text-lg font-semibold">
          {SITE.whatsappUrl && (
            <a href={SITE.whatsappUrl} className="underline decoration-1 underline-offset-[6px] hover:decoration-2">
              Write on WhatsApp
            </a>
          )}
          {SITE.supportEmail && (
            <a href={`mailto:${SITE.supportEmail}`} className="underline decoration-1 underline-offset-[6px] hover:decoration-2">
              {SITE.supportEmail}
            </a>
          )}
        </div>
      </div>
      <InquiryForm />
    </div>
  );
}

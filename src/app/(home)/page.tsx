import type { Metadata } from 'next';
import Image from 'next/image';
import { PlanPicker } from '@/components/shared/plan-picker';
import { Questions } from '@/components/shared/questions';
import today from '@/images/today.webp';
import { TRIAL_DAYS } from '@/lib/pricing';
import { Abilities } from './_components/abilities';
import { Story } from './_components/story';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <>
      <Story />
      <section className="overflow-clip bg-card px-gutter py-[clamp(5rem,11vw,10rem)]">
        <h2 className="headline max-w-[14ch] text-title">The whole day on one screen.</h2>
        <p className="mt-5 max-w-[46ch] text-lg text-muted-foreground">
          What is late, what is ready to sign, what came in and what is still owed. This is the real product, with made-up patients.
        </p>
        <Image
          src={today}
          alt="The Today page: samples in order of urgency, with the money received and still to collect"
          sizes="(max-width: 700px) 170vw, 90vw"
          className="mt-[6vw] rounded-2xl shadow-lifted max-sm:w-[170vw] max-sm:max-w-none"
        />
      </section>
      <Abilities />
      <section className="px-gutter py-[clamp(5rem,11vw,10rem)]">
        <h2 className="headline text-title">The price is on the page.</h2>
        <p className="mt-5 max-w-[46ch] text-lg text-muted-foreground">
          For labs in India. The first {TRIAL_DAYS} days are free, and you do not give a card number.
        </p>
        <div className="mt-[5vw]">
          <PlanPicker />
        </div>
      </section>
      <Questions />
    </>
  );
}

import type { Metadata } from 'next';
import Image from 'next/image';
import { ButtonLink } from '@/components/ui/button-link';
import reportOnPaper from '@/images/report-paper.png';
import reportOnPhone from '@/images/report-phone.webp';

export const metadata: Metadata = {
  title: 'Sample report',
  description: 'The same signed report on A4 paper and on the patient’s phone. Made by Pathiq, with a made-up patient.',
  alternates: { canonical: '/sample-report' },
};

export default function SampleReportPage() {
  return (
    <div className="px-gutter pt-[clamp(8rem,14vw,12rem)] pb-[clamp(5rem,11vw,10rem)]">
      <h1 className="headline max-w-[13ch] text-title">One report, on paper and on the phone.</h1>
      <p className="mt-6 max-w-[52ch] text-lg text-muted-foreground">
        The doctor gets the page they know. The patient sees first what is outside normal, in plain words. Pathiq made this report; the lab and the patient are made up.
      </p>
      <ButtonLink href="/sample-report.pdf" target="_blank" prefetch={false} className="mt-7">
        Open the PDF
      </ButtonLink>
      <div className="mt-[clamp(3rem,6vw,6rem)] grid items-start gap-x-[6vw] gap-y-14 sm:grid-cols-[1.7fr_1fr]">
        <figure>
          <Image src={reportOnPaper} alt="The report on A4 paper. The low hemoglobin is marked, with a line that shows how far it is from normal." sizes="(max-width: 700px) 90vw, 55vw" className="rounded-md shadow-lifted" />
          <figcaption className="mt-5 text-muted-foreground">On plain paper. With your letterhead, the top and the bottom stay empty.</figcaption>
        </figure>
        <figure className="sm:sticky sm:top-28">
          <Image src={reportOnPhone} alt="The report on a phone. It opens with the one result outside normal." sizes="(max-width: 700px) 75vw, 28vw" className="w-full max-w-90 rounded-[2.5rem] border-9 border-foreground shadow-lifted" />
          <figcaption className="mt-5 text-muted-foreground">From a link or the QR code on the paper. It works for 90 days, without an app or a password.</figcaption>
        </figure>
      </div>
    </div>
  );
}

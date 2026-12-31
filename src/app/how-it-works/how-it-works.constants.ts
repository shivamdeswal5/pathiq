import type { StaticImageData } from 'next/image';
import billing from '@/images/billing.webp';
import homeVisits from '@/images/home-visits.webp';
import newSample from '@/images/new-sample.webp';
import reportPaper from '@/images/report-paper.png';
import results from '@/images/results.webp';
import today from '@/images/today.webp';

export interface Step {
  title: string;
  text: string;
  points: readonly string[];
  picture: StaticImageData;
  alt: string;
}

/** A working day in the app, in the order it happens. Every sentence must be true of the app as it is today. */
export const STEPS: readonly Step[] = [
  {
    title: 'The patient arrives.',
    text: 'Type the name and choose the tests. Pathiq adds up the bill and lists the tubes to take, by the colour of the cap.',
    points: ['Someone who was here before is found by name or phone', 'Pay now, later, or a part of it', 'Stickers of 50 × 25 mm print from your browser'],
    picture: newSample,
    alt: 'New sample: the patient, the chosen tests and the tubes to take',
  },
  {
    title: 'You see what is next.',
    text: 'Every open sample stands in one list with the time it is due. What is late comes first.',
    points: ['Which samples are ready to sign', 'For the owner: money received today, and still to collect', 'Search by name, phone or sample number'],
    picture: today,
    alt: 'Today: the list of samples in order of urgency',
  },
  {
    title: 'You enter the results.',
    text: 'Each number is compared with the normal range for that patient. What lies outside is marked in words, not only in colour.',
    points: ['Your typing is saved as you go', 'Dangerously high or low results ask who told the doctor. Limits are set for some tests, and you can add them to others', 'Ranges can differ by age and sex, and you can change them'],
    picture: results,
    alt: 'Entering results: the values outside normal are marked with how far they are from normal',
  },
  {
    title: 'You sign.',
    text: 'After the signature nobody can type over a result. The report prints on plain paper or on your letterhead.',
    points: ['Only the people you allow can sign', 'Your logo and your signature on the report', 'The patient opens it from a link, in English or Hindi'],
    picture: reportPaper,
    alt: 'The signed report on A4 paper',
  },
  {
    title: 'You count the money.',
    text: 'Who paid, how, and who still owes. In the evening, count the cash and see if it matches.',
    points: ['Cash, UPI and card kept apart', 'What the lab spent, on the same page', 'An unpaid bill never blocks a report'],
    picture: billing,
    alt: 'Billing: the money received today by way of payment, and who still owes',
  },
  {
    title: 'You go to the patient.',
    text: 'Book home visits, choose who goes, and tick off the tubes when they reach the lab.',
    points: ['Address, map and phone one tap away', 'It says who has to come fasting', 'The visit becomes a sample without typing it again'],
    picture: homeVisits,
    alt: 'Home visits: today’s visits in order, with the address and the tests',
  },
];

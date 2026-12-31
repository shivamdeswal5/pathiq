import { TRIAL_DAYS } from '@/lib/pricing';

export const QUESTIONS = [
  {
    question: 'Are the 23 tests really ready to use?',
    answer:
      'The names, units, tubes and normal ranges for adults are filled in. Ranges differ between machines and labs, so check them with your pathologist before the first report. You can change every one. Ranges for children are not filled in: add your own.',
  },
  {
    question: 'Which printer and scanner do I need?',
    answer:
      'Reports print on your normal A4 printer. Stickers are made for rolls of 50 × 25 mm and print from your browser. A USB scanner that types like a keyboard works in the search box on the Today page. We have not tested every model, so try yours in the free days.',
  },
  {
    question: 'My letterhead is already printed. Will the results print over it?',
    answer: 'You set in millimetres how much space to leave at the top and the bottom. Print one page on your own paper and correct it until it fits.',
  },
  {
    question: 'Who can sign a report?',
    answer:
      'You choose who may sign, and that person needs a medical registration number in Pathiq. We do not check the number. Who is allowed to sign is decided by the law where you work, not by Pathiq. Nobody gets “Dr.” before their name unless you write it.',
  },
  {
    question: 'Does Pathiq send WhatsApp messages by itself?',
    answer: 'No. It opens WhatsApp with the message ready, and you press send. So you see every message before it goes, and there is no price for each message.',
  },
  {
    question: `What happens after the ${TRIAL_DAYS} free days?`,
    answer: 'You choose a plan. If you need more time to pay, you have three more days. After that you cannot register new samples, but you can still open, finish and print the reports you have.',
  },
  {
    question: 'Can I use Pathiq outside India?',
    answer:
      'Not yet. Phone numbers, prices and tax are made for India today. We are working on Nepal, Nigeria and Sri Lanka first. Tell us about your lab on the contact page and we write to you when we open in your country.',
  },
] as const;

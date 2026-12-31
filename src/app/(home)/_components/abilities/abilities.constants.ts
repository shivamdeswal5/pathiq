/** Checked against the code on 2026-12-31 (docs/marketing/website-claims.md). Keep both lists true. */
export const ABILITIES = [
  {
    title: 'What it does today',
    items: [
      '23 common tests filled in for adults, and your own beside them',
      'Prints on your own letterhead',
      'Bills, part payments and what is still owed',
      'Home visits, and tests you send to other labs',
      'A different sign-in for each person, with only what they need',
    ],
  },
  {
    title: 'What it does not do yet',
    items: [
      'Correct a report after it is signed',
      'Connect to analyzers',
      'Work without the Internet',
      'Run several branches as one lab',
      'Send WhatsApp, emails or SMS to patients by itself',
      'Work with other currencies than rupees',
    ],
  },
] as const;

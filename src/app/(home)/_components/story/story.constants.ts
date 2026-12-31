interface SceneWords {
  time?: string;
  title: string;
  text: string;
  /** White, low on the screen, because the film plays behind it. */
  isOverFilm?: boolean;
}

/** The scenes after the opening, in order. Every sentence must be true of the app as it is today. */
export const SCENES: readonly SceneWords[] = [
  { time: '8:10, in the chair', title: 'It starts with trust.', text: 'Someone holds out an arm. Everything after this has to be right.', isOverFilm: true },
  { title: 'One tube.', text: 'Follow it through the morning.', isOverFilm: true },
  {
    time: '8:14, before it leaves your hand',
    title: 'A name on every tube.',
    text: 'Choose the tests. Pathiq lists the tubes to take and prints the stickers from your browser.',
  },
  { time: '10:40, at the bench', title: 'The odd result stands out.', text: 'Every number is compared with the normal range. Type another one and see.' },
  { time: '11:05, one signature', title: 'Signed, and locked.', text: 'Only people allowed to sign can do it. After that, nobody types over a result.' },
  {
    time: '11:06, on the patient’s phone',
    title: 'A report people can read.',
    text: 'Send it on WhatsApp with a click. No app, no password, and what is outside normal comes first.',
  },
];

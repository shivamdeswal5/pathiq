export type StoryActId = 'intake' | 'bench' | 'letterhead' | 'whatsapp';

export interface StoryActData {
  id: StoryActId;
  actNumber: number;
  time: string;
  timecode: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  routeHint: string;
  previewImage: string;
}

export const CINEMA_SEQUENCE_FRAMES: readonly string[] = [
  '/images/cinema/frame-01-prep.jpg',
  '/images/cinema/frame-02-venipuncture.jpg',
  '/images/cinema/frame-03-barcode.jpg',
  '/images/cinema/frame-04-analyzer.jpg',
  '/images/cinema/frame-05-pathologist-bench.jpg',
  '/images/cinema/frame-06-letterhead.jpg',
  '/images/cinema/frame-07-whatsapp.jpg',
] as const;

export const STORY_ACTS: readonly StoryActData[] = [
  {
    id: 'intake',
    actNumber: 1,
    time: 'Step 01',
    timecode: '00:01 • VENIPUNCTURE',
    period: 'Intake & Labels',
    title: 'Walk-In Intake & 50×25mm Tube Sticker Print',
    subtitle: 'Create patient accessions and Code-128 vacutainer labels before blood draw',
    description:
      'Replace handwritten intake registers with mobile-matched accession IDs (R-XXXX) and instant 50×25mm Code-128 stickers printed straight from the browser onto thermal label rolls.',
    badge: 'Intake Desk',
    routeHint: '/reports/new',
    previewImage: '/images/cinema/frame-02-venipuncture.jpg',
  },
  {
    id: 'bench',
    actNumber: 2,
    time: 'Step 02',
    timecode: '00:02 • STICKER & BENCH ENTRY',
    period: 'Result Entry',
    title: '50×25mm Tube Labels & Numeric Bench Entry',
    subtitle: 'Find accessions by number and enter numeric results cleanly at the bench',
    description:
      'Filter the daily sample worklist by accession ID or patient mobile. Technicians enter numeric values with keyboard navigation while out-of-range parameters highlight automatically.',
    badge: 'Result Console',
    routeHint: '/reports/[id]/entry',
    previewImage: '/images/cinema/frame-03-barcode.jpg',
  },
  {
    id: 'letterhead',
    actNumber: 3,
    time: 'Step 03',
    timecode: '00:04 • AI & OFFSET PRINT',
    period: 'Sign-Off & Print',
    title: 'Pathologist Verification & Pre-Printed Stationery Fit',
    subtitle: 'Merge outsourced results and dial millimeter print margins for your paper pad',
    description:
      'Draft optional AI clinical remarks with pathologist review and sign-off lock. Print directly onto local offset stationery pads using saved top and bottom millimeter spacing.',
    badge: 'Verification & Print',
    routeHint: '/settings + /referrals',
    previewImage: '/images/cinema/frame-05-pathologist-bench.jpg',
  },
  {
    id: 'whatsapp',
    actNumber: 4,
    time: 'Step 04',
    timecode: '00:05 • WHATSAPP QR',
    period: 'Patient Delivery',
    title: '1-Click WhatsApp Report Link & Bilingual Summary',
    subtitle: 'Tamper-evident public QR verification with Hindi & English guidance',
    description:
      'Open pre-filled WhatsApp delivery messages with the patient report link in one click. Scanning the report QR opens the public portal with calm layperson guidance.',
    badge: 'Patient Portal',
    routeHint: '/v/[token]',
    previewImage: '/images/cinema/frame-07-whatsapp.jpg',
  },
] as const;

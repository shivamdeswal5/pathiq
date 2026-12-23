import {
  Activity,
  BadgePercent,
  FileCheck2,
  Home,
  MessageCircle,
  Printer,
  type LucideIcon,
} from 'lucide-react';

export interface LabNetworkNodeData {
  id: string;
  side: 'input' | 'core' | 'output';
  title: string;
  subtitle: string;
  detail: string;
  metric: string;
  icon: LucideIcon;
}

export const LAB_NETWORK_INPUTS: readonly LabNetworkNodeData[] = [
  {
    id: 'intake',
    side: 'input',
    title: 'Reception Desk',
    subtitle: '50×25mm Thermal Barcode',
    detail:
      'Walk-in patients are matched by mobile number and labeled with Code-128 thermal stickers compatible with TVS, TSC, and Zebra printers.',
    metric: 'Accession & Labels',
    icon: Printer,
  },
  {
    id: 'bench',
    side: 'input',
    title: 'Biochemistry Bench',
    subtitle: 'Reference Interval Flagging',
    detail:
      'Technicians enter results via keyboard navigation while age/gender reference ranges flag abnormal values before pathologist review.',
    metric: 'Result Validation',
    icon: Activity,
  },
  {
    id: 'phlebotomy',
    side: 'input',
    title: 'Home Phlebotomy',
    subtitle: 'Daily Collection List',
    detail:
      'Log doorstep sample collection requests with patient address, time slot, and runner assignment alongside walk-in accessions.',
    metric: 'Collection Queue',
    icon: Home,
  },
] as const;

export const LAB_NETWORK_CORE: LabNetworkNodeData = {
  id: 'core',
  side: 'core',
  title: 'Pathiq LabOS Core',
  subtitle: 'Unified Multi-Tenant Record',
  detail:
    'Connects sample registration, result entry, outsourced test merges, pathologist sign-off, and billing invoices inside one shared record.',
  metric: 'Real-Time Sync',
  icon: FileCheck2,
};

export const LAB_NETWORK_OUTPUTS: readonly LabNetworkNodeData[] = [
  {
    id: 'signoff',
    side: 'output',
    title: 'Pathologist Sign-Off',
    subtitle: 'Digital Sign-Off & Print',
    detail:
      'Calibrates in-lab A4 print margins for local press stationery and generates QR-verified reports with digital pathologist credentials.',
    metric: 'Digital Signature',
    icon: FileCheck2,
  },
  {
    id: 'whatsapp',
    side: 'output',
    title: 'Patient WhatsApp',
    subtitle: 'Report Link & QR Portal',
    detail:
      'Send verified report links on WhatsApp with a public QR verification page and bilingual Hindi/English smart summary.',
    metric: 'Public QR Portal',
    icon: MessageCircle,
  },
  {
    id: 'ledger',
    side: 'output',
    title: 'Doctor & Billing Ledger',
    subtitle: 'Cash, UPI & Referrals',
    detail:
      'Maintains neutral referring-doctor records (manual settlement) alongside patient invoices and operational lab expenses.',
    metric: 'Billing & Expenses',
    icon: BadgePercent,
  },
] as const;

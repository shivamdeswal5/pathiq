import type { ComponentType } from 'react';
import { WorklistView } from './_components/worklist-view';
import { ResultEntryView } from './_components/result-entry-view';
import { OutsourcedSyncView } from './_components/outsourced-sync-view';
import { ReferringDoctorsView } from './_components/referring-doctors-view';
import { WhatsappReportView } from './_components/whatsapp-report-view';
import { AiPreview } from './_components/ai-preview';
import { CatalogPreview } from './_components/catalog-preview';
import { RolesPreview } from './_components/roles-preview';
import { CollectionsPreview } from './_components/collections-preview';
import { SettingsPreview } from './_components/settings-preview';
import { LetterheadScrubber } from './_components/letterhead-scrubber';

export type ProductViewId =
  | 'worklist'
  | 'entry'
  | 'outsourced'
  | 'referrals'
  | 'delivery'
  | 'letterhead'
  | 'ai'
  | 'catalog'
  | 'roles'
  | 'collections'
  | 'settings';

export interface ProductShowcaseTab {
  id: ProductViewId;
  label: string;
  route: string;
  caption: string;
}

export const PRODUCT_SHOWCASE_TABS: readonly ProductShowcaseTab[] = [
  {
    id: 'worklist',
    label: 'Accession Register',
    route: '/accessions',
    caption: 'Daily patient queue, sample collection status, and barcode intake.',
  },
  {
    id: 'entry',
    label: 'Result Entry',
    route: '/reports/[id]/entry',
    caption: 'Keyboard-driven parameter entry with reference-range panic flags.',
  },
  {
    id: 'outsourced',
    label: 'Outsourced Sync',
    route: '/referrals?tab=outsourced',
    caption: 'Track reference lab send-outs and merge them into one patient PDF.',
  },
  {
    id: 'referrals',
    label: 'Doctors',
    route: '/referrals',
    caption: 'See which doctors wait for a report, and whether their reports went out on time.',
  },
  {
    id: 'delivery',
    label: 'Report & WhatsApp',
    route: '/reports/[id]/preview',
    caption: 'Signed PDF delivery via WhatsApp with public QR verification.',
  },
  {
    id: 'letterhead',
    label: 'Letterhead Scrubber',
    route: '/settings?tab=print',
    caption: 'Interactive millimeter dial calibrating test tables around local press stationery.',
  },
  {
    id: 'ai',
    label: 'AI Assistant',
    route: '/reports/[id]/entry',
    caption: 'Drafts remarks for the pathologist to edit and sign.',
  },
  {
    id: 'catalog',
    label: 'Test Catalog',
    route: '/panels',
    caption: 'Configure panels, parameters, reference ranges, and INR pricing.',
  },
  {
    id: 'roles',
    label: 'Staff RBAC',
    route: '/settings?tab=team',
    caption: 'Separate permissions for Owner, Pathologist, Technician, and Phlebotomist.',
  },
  {
    id: 'collections',
    label: 'Home Pickups',
    route: '/collections',
    caption: 'Daily home sample collection list with runner assignment.',
  },
  {
    id: 'settings',
    label: 'Letterhead & NABL',
    route: '/settings',
    caption: 'Millimeter margin calibration for pre-printed offset stationery.',
  },
] as const;

export const PRODUCT_VIEW_REGISTRY: Record<ProductViewId, ComponentType> = {
  worklist: WorklistView,
  entry: ResultEntryView,
  outsourced: OutsourcedSyncView,
  referrals: ReferringDoctorsView,
  delivery: WhatsappReportView,
  letterhead: LetterheadScrubber,
  ai: AiPreview,
  catalog: CatalogPreview,
  roles: RolesPreview,
  collections: CollectionsPreview,
  settings: SettingsPreview,
};

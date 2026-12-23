'use client';

import { Calculator, GitBranch, PlayCircle } from 'lucide-react';
import { FloatingActionMenu, type FloatingActionOption } from '@/components/animations';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { config } from '@/config/site';

export function FloatingDock() {
  const options: FloatingActionOption[] = [
    {
      id: 'how',
      label: 'See how it works',
      icon: <PlayCircle className="w-4 h-4 text-[#17C9B0]" />,
      onClick: () => {
        document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp Live Walkthrough',
      icon: <WhatsAppIcon size={16} className="text-[#25D366]" />,
      href: config.getWhatsAppUrl(
        'Hi, I run a diagnostic lab and want a live Pathiq walkthrough',
      ),
      external: true,
    },
    {
      id: 'roi',
      label: 'Cost Estimator',
      icon: <Calculator className="w-4 h-4 text-[#17C9B0]" />,
      onClick: () => {
        document.getElementById('roi-calculator')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'workflow',
      label: 'Diagnostic Workflow',
      icon: <GitBranch className="w-4 h-4 text-[#17C9B0]" />,
      href: '/workflow',
    },
  ];

  return (
    <FloatingActionMenu
      options={options}
      triggerLabel="Open Pathiq quick actions"
    />
  );
}

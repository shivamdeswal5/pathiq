import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EstimateCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  unit: string;
  /** The assumption behind the number. */
  note: string;
  isHighlighted?: boolean;
}

export function EstimateCard({ icon: Icon, label, value, unit, note, isHighlighted }: EstimateCardProps) {
  return (
    <div className="p-5 rounded-2xl bg-[#101D2D]/80 border border-[#20344D] space-y-2.5">
      <div className="w-9 h-9 rounded-xl bg-[#152538] text-[#17C9B0] flex items-center justify-center">
        <Icon className="w-4 h-4" />
      </div>
      <p className="text-xs text-slate-400 font-medium">{label}</p>
      <p className={cn('text-3xl font-extrabold font-mono tabular-nums', isHighlighted ? 'text-[#17C9B0]' : 'text-[#F4F5F2]')}>
        {value} <span className="text-sm font-sans font-normal text-slate-400">{unit}</span>
      </p>
      <p className="text-xs text-slate-400 leading-snug">{note}</p>
    </div>
  );
}

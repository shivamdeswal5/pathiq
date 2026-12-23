'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import type { LabNetworkNodeData } from '../../lab-network-section.constants';

interface NetworkNodeProps {
  node: LabNetworkNodeData;
  isSelected: boolean;
  onSelect: (node: LabNetworkNodeData) => void;
}

export const NetworkNode = forwardRef<HTMLButtonElement, NetworkNodeProps>(
  ({ node, isSelected, onSelect }, ref) => {
    const Icon = node.icon;

    return (
      <button
        ref={ref}
        type="button"
        onClick={() => onSelect(node)}
        aria-pressed={isSelected}
        className={cn(
          'relative z-10 w-full text-left p-3.5 sm:p-4 rounded-2xl border backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center gap-3',
          isSelected
            ? 'bg-[#152538] border-[#17C9B0] shadow-lg shadow-[#17C9B0]/15'
            : 'bg-[#101D2D]/90 border-[#20344D] hover:border-[#17C9B0]/50',
        )}
      >
        <div
          className={cn(
            'w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors',
            isSelected
              ? 'bg-[#17C9B0]/20 border-[#17C9B0]/60 text-[#17C9B0]'
              : 'bg-[#152538] border-[#20344D] text-slate-300',
          )}
        >
          <Icon className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-bold text-[#F4F5F2] truncate">{node.title}</p>
          <p className="text-[11px] text-slate-400 truncate">{node.subtitle}</p>
        </div>
      </button>
    );
  },
);

NetworkNode.displayName = 'NetworkNode';

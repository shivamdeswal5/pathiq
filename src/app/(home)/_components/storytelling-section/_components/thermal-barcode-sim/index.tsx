'use client';

import { useEffect, useState } from 'react';
import { Printer } from 'lucide-react';

const BARCODE_BAR_WIDTHS = [
  3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 4, 1, 2, 3, 1, 2, 4, 2, 1, 3, 2, 1, 3, 4, 1, 2, 3,
] as const;

const PRINT_RESET_DELAY_MS = 2000;

export function ThermalBarcodeSim() {
  const [printed, setPrinted] = useState(false);

  useEffect(() => {
    if (!printed) return;
    const timer = setTimeout(() => setPrinted(false), PRINT_RESET_DELAY_MS);
    return () => clearTimeout(timer);
  }, [printed]);

  return (
    <div className="rounded-xl bg-slate-900 p-4 border border-slate-800 text-white space-y-3">
      <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
        <span className="font-mono">50×25mm Thermal Label Preview</span>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setPrinted(true);
          }}
          className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold transition-all cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>{printed ? 'Printed!' : 'Simulate Print'}</span>
        </button>
      </div>

      <div
        className={`w-full max-w-xs mx-auto p-3 bg-white text-slate-900 rounded border border-slate-300 font-mono text-[11px] shadow-sm transition-transform duration-300 ${
          printed ? 'translate-y-1 shadow-lg ring-2 ring-teal-400' : ''
        }`}
      >
        <div className="flex justify-between items-center border-b border-slate-300 pb-1 font-bold">
          <span>SUNITA SHARMA, 46/F</span>
          <span>ID: #891</span>
        </div>
        <div className="py-1 text-[10px] text-slate-600">CBC • HbA1c • LFT | EDTA / Plain</div>
        <div className="flex items-center justify-center gap-[2px] h-7 bg-white my-1 overflow-hidden px-2">
          {BARCODE_BAR_WIDTHS.map((barWidth, idx) => (
            <div key={idx} className="bg-black h-full" style={{ width: `${barWidth}px` }} />
          ))}
        </div>
        <div className="text-center text-[9px] text-slate-500 font-bold">*LAB-2026-0891*</div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';

const DEFAULT_MARGIN_MM = 50;

export function LetterheadAlignSim() {
  const [headerMargin, setHeaderMargin] = useState(DEFAULT_MARGIN_MM);

  return (
    <div className="rounded-xl bg-slate-900 p-4 border border-slate-800 text-white space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="font-mono">Pre-Printed Letterhead Alignment</span>
        <span className="text-teal-400 font-mono font-bold">Top: {headerMargin}mm</span>
      </div>

      <div className="space-y-1">
        <input
          type="range"
          min="20"
          max="80"
          value={headerMargin}
          aria-label="Letterhead top margin in millimeters"
          onChange={(event) => setHeaderMargin(Number(event.target.value))}
          onClick={(event) => event.stopPropagation()}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-400"
        />
        <div className="flex justify-between text-[10px] text-slate-500 font-mono">
          <span>20mm</span>
          <span>Standard Offset: 50mm</span>
          <span>80mm</span>
        </div>
      </div>

      <div className="h-28 bg-white rounded p-2 text-slate-800 text-[9px] font-sans relative overflow-hidden shadow-inner border border-slate-300">
        <div
          className="bg-amber-100/80 border border-amber-300/70 rounded flex items-center justify-center font-bold text-amber-800 transition-all text-[9px]"
          style={{ height: `${headerMargin * 0.8}px` }}
        >
          [Pre-Printed Clinic Letterhead Area • Blank in Software]
        </div>
        <div className="mt-1 pt-1 border-t border-slate-300 text-slate-700 space-y-0.5 font-mono">
          <div className="font-bold text-[8px] text-slate-900">PATHIQ CLINICAL REPORT CONTENT:</div>
          <div className="flex justify-between">
            <span>Hemoglobin: 9.2 g/dL</span>
            <span>RBC Count: 3.8 mil</span>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { AlertCircle, Sparkles } from 'lucide-react';

export function CbcPanicSim() {
  return (
    <div className="rounded-xl bg-slate-900 p-4 border border-slate-800 text-white space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="font-mono">Live CBC Result Entry</span>
        <span className="flex items-center gap-1 text-rose-400 font-bold">
          <AlertCircle className="w-3.5 h-3.5" />
          Panic Value Detected
        </span>
      </div>

      <div className="rounded-lg bg-slate-950 p-2.5 border border-slate-800 text-xs font-mono space-y-1.5">
        <div className="flex justify-between items-center py-1 px-2 rounded bg-rose-500/10 border border-rose-500/30">
          <span className="font-semibold text-slate-200">Hemoglobin (Hb)</span>
          <span className="text-rose-400 font-bold">9.2 g/dL [LOW]</span>
          <span className="text-slate-500 text-[10px] hidden sm:inline">(Ref: 12.0 - 15.5)</span>
        </div>
        <div className="flex justify-between items-center py-1 px-2 text-slate-400">
          <span>Total Leukocyte (TLC)</span>
          <span className="text-emerald-400 font-semibold">7,400 /µL</span>
          <span className="text-slate-500 text-[10px] hidden sm:inline">(Ref: 4,000 - 11,000)</span>
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-teal-950/60 border border-teal-500/30 flex items-start gap-2 text-xs">
        <Sparkles className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-teal-300">Gemini Clinical Impression Auto-Drafted</p>
          <p className="text-slate-300 text-[11px] mt-0.5 leading-snug">
            &ldquo;Microcytic hypochromic red cell picture suggestive of iron deficiency anemia.
            Recommend Serum Ferritin evaluation.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

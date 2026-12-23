import { CheckCircle2, Sparkles, Stethoscope } from 'lucide-react';

export function ClinicalDraftCard() {
  return (
    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col justify-between space-y-3">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded bg-teal-100 text-teal-800">
              <Stethoscope className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-slate-900 text-xs">
              Pathologist Clinical Co-Pilot
            </span>
          </div>
          <span className="text-[10px] font-mono text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
            Result Entry Console
          </span>
        </div>

        <p className="text-[11px] text-slate-600 leading-snug">
          Analyzes out-of-range numerical parameters and drafts provisional clinical impressions in 1 click.
        </p>
        <div className="bg-white rounded-lg p-2.5 border border-slate-200 font-mono text-[11px] space-y-1">
          <div className="text-[10px] font-bold text-slate-500 uppercase">
            Observed Abnormal Parameters:
          </div>
          <div className="flex flex-wrap gap-2 pt-0.5">
            <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold">
              Hb: 9.2 g/dL (LOW)
            </span>
            <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold">
              MCV: 74.0 fL (LOW)
            </span>
            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold">
              Platelets: 140,000 /µL (BORDERLINE)
            </span>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-teal-500/5 border border-teal-500/20 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-teal-600" />
              <span>Drafted Clinical Impression</span>
            </span>
            <span className="text-[9px] font-mono font-semibold text-slate-400">
              Provisional • Editable
            </span>
          </div>
          <p className="text-[11px] text-slate-800 font-mono leading-relaxed bg-white/80 p-2 rounded border border-slate-200">
            &quot;Microcytic hypochromic blood picture with mild thrombocytopenia, suggestive of Iron Deficiency Anemia. Advise Serum Ferritin, Iron Profile, and clinical correlation with referring physician.&quot;
          </p>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[10px] text-slate-500">
        <span className="flex items-center gap-1 text-emerald-700 font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Saves 70% typing time</span>
        </span>
        <span>Pathologist retains 100% final sign-off authority</span>
      </div>
    </div>
  );
}

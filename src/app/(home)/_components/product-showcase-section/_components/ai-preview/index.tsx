import { ShieldCheck, Sparkles } from 'lucide-react';
import { ClinicalDraftCard } from './_components/clinical-draft-card';
import { PatientExplainerCard } from './_components/patient-explainer-card';

export function AiPreview() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4 text-xs font-sans">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-700">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <span>AI Clinical Co-Pilot &amp; Bilingual Explainer</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800">
                NEW
              </span>
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              Provisional impression drafting for pathologists + layperson WhatsApp explanations for patients.
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 font-mono text-[10px] font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          <span>NMC Act 2019 &amp; NABL ISO 15189 Aligned</span>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ClinicalDraftCard />
        <PatientExplainerCard />
      </div>
    </div>
  );
}

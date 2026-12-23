'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileCheck, Languages, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LANGUAGES, TEXTS, type Language } from './patient-explainer-card.constants';

export function PatientExplainerCard() {
  const [language, setLanguage] = useState<Language>('hi');
  const text = TEXTS[language];

  return (
    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col justify-between space-y-3">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded bg-teal-100 text-teal-800">
              <Languages className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-slate-900 text-xs">
              Bilingual Patient Explainer
            </span>
          </div>
          <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-200 text-[10px] font-semibold">
            {LANGUAGES.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={language === value}
                onClick={() => setLanguage(value)}
                className={cn(
                  'px-2 py-0.5 rounded-md transition-all',
                  language === value ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-[11px] text-slate-600 leading-snug">
          Eliminates repetitive patient phone calls asking &quot;Report mein kya aaya hai?&quot; (What does my report say?).
        </p>
        <div className="bg-white rounded-lg p-3 border border-slate-200 space-y-2">
          <div className="text-[10px] font-bold uppercase tracking-wider text-teal-800">
            {text.heading}
          </div>

          <p className="text-[11px] text-slate-700 leading-relaxed">
            {text.summary}
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[10px]">
            <div className="p-1.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>{text.normalChip}</span>
            </div>
            <div className="p-1.5 rounded bg-amber-50 border border-amber-200 text-amber-800 font-semibold flex items-center gap-1.5">
              <AlertTriangle className="w-3 h-3 text-amber-600" />
              <span>{text.lowChip}</span>
            </div>
          </div>
          <div className="p-2 rounded bg-slate-100 border border-slate-200 text-[10px] text-slate-600 flex items-start gap-1.5">
            <FileCheck className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
            <span>
              {text.disclaimer}
            </span>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[10px] text-slate-500">
        <span className="flex items-center gap-1 text-teal-700 font-semibold">
          <Send className="w-3 h-3" />
          <span>Delivered via WhatsApp &amp; QR link</span>
        </span>
        <span>Zero extra paper used</span>
      </div>
    </div>
  );
}

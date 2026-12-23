'use client';

import { CheckCircle2, FileText } from 'lucide-react';

export function WhatsAppDispatchSim() {
  return (
    <div className="rounded-xl bg-slate-900 p-4 border border-slate-800 text-white space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="font-mono">WhatsApp Delivery Preview</span>
        <span className="text-emerald-400 flex items-center gap-1 font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          Delivered
        </span>
      </div>

      <div className="rounded-xl bg-[#0b141a] p-3 text-xs space-y-2 border border-slate-800">
        <div className="p-2.5 rounded-lg bg-[#202c33] text-slate-200 space-y-1.5">
          <p className="font-semibold text-emerald-400 text-[11px]">
            Apex Diagnostics • Deswal Center
          </p>
          <p className="text-[11px] text-slate-300 leading-snug">
            नमस्ते Sunita जी, आपकी CBC व HbA1c रिपोर्ट तैयार है। नीचे दिए गए लिंक से डाउनलोड करें:
          </p>

          <div className="mt-2 flex items-center gap-2.5 p-2 rounded bg-[#111b21] border border-slate-700">
            <div className="p-1.5 rounded bg-rose-500/20 text-rose-400">
              <FileText className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-mono text-[10px] text-slate-200 truncate">
                Report_SunitaSharma_891.pdf
              </p>
              <p className="text-[9px] text-slate-500">248 KB • NABL Signed</p>
            </div>
            <span className="text-teal-400 text-[10px] font-bold">PDF</span>
          </div>
        </div>
      </div>
    </div>
  );
}

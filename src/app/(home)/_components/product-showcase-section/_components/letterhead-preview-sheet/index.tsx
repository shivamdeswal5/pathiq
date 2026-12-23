import { MoveHorizontal } from 'lucide-react';

export const SCRUBBER_LIMITS = {
  minTopMm: 14,
  maxTopMm: 52,
  safeTopThresholdMm: 34,
  minBottomMm: 10,
  maxBottomMm: 34,
  headerBandHeightMm: 34,
  footerBandHeightMm: 22,
} as const;

const SAMPLE_PANEL_ROWS = [
  { parameter: 'Hemoglobin (Hb)', result: '13.8', unit: 'g/dL', range: '12.0 – 15.5' },
  { parameter: 'Total Leukocyte Count', result: '7,400', unit: '/cumm', range: '4,000 – 11,000' },
  { parameter: 'Platelet Count', result: '2.45', unit: 'Lakhs/cumm', range: '1.50 – 4.50' },
  { parameter: 'HbA1c (HPLC)', result: '6.8', unit: '%', range: '< 5.7 (High)', flag: true },
] as const;

interface LetterheadPreviewSheetProps {
  topMarginMm: number;
  bottomMarginMm: number;
  splitPercent: number;
  onSplitChange: (nextSplit: number) => void;
}

export function LetterheadPreviewSheet({
  topMarginMm,
  bottomMarginMm,
  splitPercent,
  onSplitChange,
}: LetterheadPreviewSheetProps) {
  return (
    <div className="lg:col-span-7 space-y-3">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#475569]">
        <span className="inline-flex items-center gap-1.5">
          <MoveHorizontal className="w-3.5 h-3.5 text-[#0D9488]" />
          <span>Left: Generic Print Overlap • Right: LabOS Calibrated</span>
        </span>
        <span>A4 Preview ({splitPercent}% split)</span>
      </div>

      <div className="relative h-[380px] rounded-xl border border-[#D8DCD3] bg-white overflow-hidden shadow-inner select-none">
        <div
          style={{ height: `${SCRUBBER_LIMITS.headerBandHeightMm * 2.2}px` }}
          className="absolute inset-x-0 top-0 z-10 bg-slate-100/90 border-b-2 border-dashed border-amber-400/70 px-5 flex items-center justify-between"
        >
          <div>
            <p className="font-display font-extrabold text-sm tracking-wide text-[#101D2D]">
              ILLUSTRATIVE PRE-PRINTED PRESS HEADER
            </p>
            <p className="text-[10px] font-mono text-slate-500">
              Locked Ink Zone ({SCRUBBER_LIMITS.headerBandHeightMm}mm Header Band)
            </p>
          </div>
          <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-mono">
            DO NOT PRINT OVER
          </span>
        </div>

        <div className="absolute inset-0 px-5 pt-6 text-xs opacity-70">
          <p className="font-mono text-[10px] text-rose-700 font-bold mb-1">
            Uncalibrated PDF (Prints Over Ink Header)
          </p>
          <div className="space-y-1.5 border border-rose-200 bg-rose-50/40 rounded-lg p-3">
            {SAMPLE_PANEL_ROWS.map((row) => (
              <div key={row.parameter} className="flex justify-between font-mono text-[11px]">
                <span>{row.parameter}</span>
                <span>
                  {row.result} {row.unit}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{ clipPath: `inset(0 0 0 ${splitPercent}%)` }}
          className="absolute inset-0 bg-white px-5 pb-4"
        >
          <div style={{ paddingTop: `${topMarginMm * 2.2}px` }} className="transition-all">
            <div className="rounded-lg border border-teal-200 bg-[#F9FAF8] p-3.5 space-y-2">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-200 text-[11px] font-mono">
                <span className="font-bold text-[#101D2D]">HEMATOLOGY &amp; DIABETES PROFILE</span>
                <span className="text-[#0D9488] font-semibold">PT-8492</span>
              </div>
              {SAMPLE_PANEL_ROWS.map((row) => (
                <div
                  key={row.parameter}
                  className="grid grid-cols-12 text-[11px] font-mono py-0.5 items-center"
                >
                  <span className="col-span-6 text-slate-800 font-medium">{row.parameter}</span>
                  <span
                    className={`col-span-3 font-bold ${
                      'flag' in row && row.flag ? 'text-rose-700' : 'text-slate-900'
                    }`}
                  >
                    {row.result} {row.unit}
                  </span>
                  <span className="col-span-3 text-right text-slate-500">{row.range}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{ height: `${Math.max(36, bottomMarginMm * 1.9)}px` }}
          className="absolute inset-x-0 bottom-0 z-10 bg-slate-100/90 border-t-2 border-dashed border-amber-400/70 px-5 flex items-center justify-between text-[10px] font-mono text-slate-600"
        >
          <span>Pre-Printed Footer Address</span>
          <span>Gap: {bottomMarginMm}mm</span>
        </div>

        <div
          style={{ left: `${splitPercent}%` }}
          className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#0D9488] shadow-[0_0_12px_rgba(13,148,136,0.5)]"
        />
      </div>

      <input
        type="range"
        min={15}
        max={85}
        value={splitPercent}
        onChange={(e) => onSplitChange(Number(e.target.value))}
        aria-label="Drag comparison split between uncalibrated and LabOS calibrated output"
        className="w-full min-h-[44px] accent-[#101D2D] cursor-pointer"
      />
    </div>
  );
}

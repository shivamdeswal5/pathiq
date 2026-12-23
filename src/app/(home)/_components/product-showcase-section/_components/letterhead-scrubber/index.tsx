'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Ruler } from 'lucide-react';
import {
  LetterheadPreviewSheet,
  SCRUBBER_LIMITS,
} from '../letterhead-preview-sheet';

export function LetterheadScrubber() {
  const [topMarginMm, setTopMarginMm] = useState(38);
  const [bottomMarginMm, setBottomMarginMm] = useState(24);
  const [splitPercent, setSplitPercent] = useState(50);

  const isTopCollision = topMarginMm < SCRUBBER_LIMITS.safeTopThresholdMm;
  const isBottomCollision = bottomMarginMm < SCRUBBER_LIMITS.footerBandHeightMm;
  const isAligned = !isTopCollision && !isBottomCollision;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-slate-900">
      <div className="lg:col-span-5 space-y-5 bg-[#F9FAF8] rounded-xl border border-[#E1E4DD] p-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#0D9488] font-semibold">
            <Ruler className="w-3.5 h-3.5" />
            <span>Pre-Printed Stationery Dial</span>
          </div>
          <h3 className="font-display text-lg font-bold text-[#0F172A] mt-1">
            Calibrate Offset Letterhead Margins
          </h3>
        </div>

        <p className="text-xs text-[#475569] leading-relaxed">
          Most standalone Indian labs buy bulk offset stationery from a local press. Drag the
          millimeter dials below so patient tables land cleanly inside empty paper space.
        </p>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <label htmlFor="top-margin-mm" className="font-semibold text-[#0F172A]">
              Top Header Offset
            </label>
            <span className="px-2 py-0.5 rounded bg-white border border-[#E1E4DD] font-bold text-[#0D9488]">
              {topMarginMm} mm
            </span>
          </div>
          <input
            id="top-margin-mm"
            type="range"
            min={SCRUBBER_LIMITS.minTopMm}
            max={SCRUBBER_LIMITS.maxTopMm}
            value={topMarginMm}
            onChange={(e) => setTopMarginMm(Number(e.target.value))}
            className="w-full min-h-[44px] accent-[#0D9488] cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <label htmlFor="bottom-margin-mm" className="font-semibold text-[#0F172A]">
              Footer Stamp &amp; Signature Gap
            </label>
            <span className="px-2 py-0.5 rounded bg-white border border-[#E1E4DD] font-bold text-[#0D9488]">
              {bottomMarginMm} mm
            </span>
          </div>
          <input
            id="bottom-margin-mm"
            type="range"
            min={SCRUBBER_LIMITS.minBottomMm}
            max={SCRUBBER_LIMITS.maxBottomMm}
            value={bottomMarginMm}
            onChange={(e) => setBottomMarginMm(Number(e.target.value))}
            className="w-full min-h-[44px] accent-[#0D9488] cursor-pointer"
          />
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setTopMarginMm(38);
              setBottomMarginMm(24);
            }}
            className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium bg-white border border-[#E1E4DD] hover:border-[#0D9488] text-[#0F172A] transition cursor-pointer"
          >
            Standard Offset (38mm / 24mm)
          </button>
          <button
            type="button"
            onClick={() => {
              setTopMarginMm(20);
              setBottomMarginMm(14);
            }}
            className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium bg-white border border-[#E1E4DD] hover:border-amber-500 text-[#0F172A] transition cursor-pointer"
          >
            Simulate Collision (20mm)
          </button>
        </div>

        <div
          className={`flex items-center gap-2.5 p-3 rounded-lg border text-xs font-medium ${
            isAligned
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-300 text-amber-900'
          }`}
        >
          {isAligned ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>0mm ink collision — ready for A4 duplex / letterhead feed.</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Overlap detected — increase margin above {SCRUBBER_LIMITS.safeTopThresholdMm}mm.</span>
            </>
          )}
        </div>
      </div>

      <LetterheadPreviewSheet
        topMarginMm={topMarginMm}
        bottomMarginMm={bottomMarginMm}
        splitPercent={splitPercent}
        onSplitChange={setSplitPercent}
      />
    </div>
  );
}

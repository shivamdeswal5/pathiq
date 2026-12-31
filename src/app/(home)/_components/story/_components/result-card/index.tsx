'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { judgeResult, NORMAL, ZONE } from './judge-result';

/** One line of the app's result page that a visitor can try. */
export function ResultCard() {
  const [typed, setTyped] = useState('11.6');
  const result = judgeResult(typed);
  const isOutside = Boolean(result?.gap);

  return (
    <div className="rounded-3xl bg-card p-[clamp(1.25rem,2.6vw,2.375rem)] shadow-lifted">
      <label htmlFor="try-result" className="block text-lg font-semibold">
        Hemoglobin
      </label>
      <p className="text-base text-muted-foreground">
        Normal is {NORMAL.low} to {NORMAL.high} g/dL
      </p>
      <div className="mt-4 mb-6 flex items-center gap-4">
        <input
          id="try-result"
          type="number"
          inputMode="decimal"
          step="0.1"
          min="0"
          max="25"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          className={cn(
            'h-19 w-36 shrink-0 rounded-xl border-2 border-input bg-card px-4 text-[2.375rem] font-semibold transition-colors max-sm:h-16 max-sm:w-30 max-sm:text-[2rem]',
            isOutside && 'border-amber bg-caution-wash',
          )}
        />
        <p aria-live="polite" className={cn('text-xl leading-tight font-semibold', isOutside && 'text-caution')}>
          {result?.verdict ?? 'Type a number'}
          {result?.gap && <span className="mt-1 block text-base font-normal">{result.gap}</span>}
        </p>
      </div>
      <div className="relative mx-3 h-1.5 rounded-full bg-muted" aria-hidden>
        <span className="absolute -top-1.25 h-4 rounded-full bg-normal-zone" style={{ left: `${ZONE.from}%`, width: `${ZONE.to - ZONE.from}%` }} />
        {result && (
          <>
            {isOutside && (
              <span
                className="absolute h-1.5 bg-amber"
                style={{ left: `${Math.min(result.dot, ZONE.to)}%`, right: `${100 - Math.max(result.dot, ZONE.from)}%` }}
              />
            )}
            <span className={cn('absolute -top-2 size-5.5 -translate-x-1/2 rounded-full bg-primary transition-colors', isOutside && 'bg-amber')} style={{ left: `${result.dot}%` }} />
          </>
        )}
      </div>
    </div>
  );
}

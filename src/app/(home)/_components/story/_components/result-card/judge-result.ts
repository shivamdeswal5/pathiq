/** Hemoglobin for a woman, as in the app's ready-made blood count. */
export const NORMAL = { low: 12, high: 15.5 } as const;
const CRITICAL = { low: 7, high: 20 } as const;

/** Where the normal zone lies on the line, in percent. */
export const ZONE = { from: 35, to: 65 } as const;

interface Judgement {
  /** The app's own words. */
  verdict: 'Normal' | 'Low' | 'High' | 'Critical low' | 'Critical high';
  /** "0.4 below normal". Null inside the normal range. */
  gap: string | null;
  /** Place of the dot on the line, in percent. */
  dot: number;
}

/** Null while there is no number to judge. */
export function judgeResult(typed: string): Judgement | null {
  const value = Number.parseFloat(typed);
  if (Number.isNaN(value) || value < 0) return null;

  const share = (value - NORMAL.low) / (NORMAL.high - NORMAL.low);
  const dot = Math.min(100, Math.max(0, ZONE.from + share * (ZONE.to - ZONE.from)));
  // As exact as the typed number, so 15.51 is "0.01 above normal".
  const digits = Math.max(1, typed.split('.')[1]?.length ?? 0);
  const away = (limit: number) => Math.abs(value - limit).toFixed(digits);

  if (value < NORMAL.low) return { verdict: value <= CRITICAL.low ? 'Critical low' : 'Low', gap: `${away(NORMAL.low)} below normal`, dot };
  if (value > NORMAL.high) return { verdict: value >= CRITICAL.high ? 'Critical high' : 'High', gap: `${away(NORMAL.high)} above normal`, dot };
  return { verdict: 'Normal', gap: null, dot };
}

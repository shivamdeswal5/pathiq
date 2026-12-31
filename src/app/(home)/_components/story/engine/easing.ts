export const clamp = (value: number, low = 0, high = 1): number => Math.min(high, Math.max(low, value));
export const mix = (from: number, to: number, share: number): number => from + (to - from) * share;

/** 0 before `from`, 1 after `to`, and a soft start and end between them. */
export const smooth = (from: number, to: number, value: number): number => {
  const t = clamp((value - from) / (to - from));
  return t * t * t * (t * (t * 6 - 15) + 10);
};

/** How far something moves towards its goal in this frame, the same on slow and fast screens. */
export const follow = (speed: number, seconds: number): number => 1 - Math.exp(-seconds * speed);

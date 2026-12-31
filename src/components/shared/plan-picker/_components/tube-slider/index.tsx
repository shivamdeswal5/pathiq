import { useId, type CSSProperties } from 'react';

interface TubeSliderProps {
  steps: readonly number[];
  step: number;
  onChange: (step: number) => void;
}

/** A sample tube lying on its side. The more samples, the fuller it is. */
export function TubeSlider({ steps, step, onChange }: TubeSliderProps) {
  const id = useId();
  const share = step / (steps.length - 1);

  return (
    <div>
      <label htmlFor={id} className="flex flex-wrap items-baseline gap-x-4 text-xl">
        <span className="headline min-w-[2ch] text-title tabular-nums">{steps[step]}</span>
        samples a day in your lab
      </label>
      <div className="mt-6 flex h-14 items-center">
        <span aria-hidden className="h-14 w-11 shrink-0 rounded-lg bg-[repeating-linear-gradient(0deg,#8a80b8_0_4px,#7a70aa_4px_6px)]" />
        <div className="relative h-11 flex-1 overflow-hidden rounded-r-full border-2 border-l-0 border-input bg-card" style={{ '--share': share } as CSSProperties}>
          <span aria-hidden className="absolute inset-y-0 left-0 w-[calc(1.25rem+(100%-2.5rem)*var(--share))] bg-linear-to-b from-[#8f1a28] to-[#52000c] transition-[width]" />
          <input
            id={id}
            type="range"
            min={0}
            max={steps.length - 1}
            value={step}
            aria-valuetext={`${steps[step]} samples a day`}
            onChange={({ target }) => onChange(target.valueAsNumber)}
            className="tube-range absolute inset-0 size-full cursor-grab active:cursor-grabbing"
          />
        </div>
      </div>
    </div>
  );
}

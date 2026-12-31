'use client';

import { useEffect } from 'react';

interface PageErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PageError({ error, reset }: PageErrorProps) {
  useEffect(() => console.error(error), [error]);

  return (
    <div className="px-gutter pt-[clamp(8rem,14vw,12rem)] pb-[clamp(5rem,11vw,10rem)]">
      <h1 className="headline max-w-[14ch] text-title">This page did not open.</h1>
      <p className="mt-6 max-w-[44ch] text-lg text-muted-foreground">The fault is on our side. Try once more; if it stays, come back in a few minutes.</p>
      <button type="button" onClick={reset} className="mt-7 min-h-12 cursor-pointer rounded-lg bg-mint px-5.5 font-semibold hover:bg-mint-hover">
        Try again
      </button>
    </div>
  );
}

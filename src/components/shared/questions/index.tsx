import { Plus } from 'lucide-react';
import { QUESTIONS } from './questions.constants';

export function Questions() {
  return (
    <section className="grid gap-x-[6vw] gap-y-10 bg-card px-gutter py-[clamp(5rem,11vw,10rem)] md:grid-cols-[1fr_1.6fr]">
      <h2 className="headline max-w-[9ch] text-title">Good questions.</h2>
      <div className="border-b">
        {QUESTIONS.map(({ question, answer }) => (
          <details key={question} className="group border-t">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
              {question}
              <Plus aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-[60ch] pb-6 text-lg text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

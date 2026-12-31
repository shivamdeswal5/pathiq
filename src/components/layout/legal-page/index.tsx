import type { ReactNode } from 'react';

interface LegalPageProps {
  title: string;
  updated: string;
  sections: readonly { title: string; content: ReactNode }[];
}

export function LegalPage({ title, updated, sections }: LegalPageProps) {
  return (
    <article className="px-gutter pt-[clamp(8rem,14vw,12rem)] pb-[clamp(5rem,11vw,10rem)]">
      <h1 className="headline text-title">{title}</h1>
      <p className="mt-4 text-muted-foreground">Last changed on {updated}</p>
      <div className="mt-12 max-w-[68ch] space-y-10 text-lg">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-2.5 text-xl font-semibold">{section.title}</h2>
            <div className="space-y-3 text-muted-foreground">{section.content}</div>
          </section>
        ))}
      </div>
    </article>
  );
}

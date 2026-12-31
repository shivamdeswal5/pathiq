import { ABILITIES } from './abilities.constants';

/** What the app does, and in the same size what it does not do. Few sellers of lab software show the second list. */
export function Abilities() {
  return (
    <section className="grid gap-x-[6vw] gap-y-14 bg-card px-gutter pb-[clamp(5rem,11vw,10rem)] sm:grid-cols-2">
      {ABILITIES.map(({ title, items }) => (
        <div key={title}>
          <h2 className="headline text-heading">{title}</h2>
          <ul className="mt-6">
            {items.map((item) => (
              <li key={item} className="border-t py-4 text-lg">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

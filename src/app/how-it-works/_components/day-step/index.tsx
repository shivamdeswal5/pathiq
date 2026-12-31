import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { Step } from '../../how-it-works.constants';

export function DayStep({ title, text, points, picture, alt }: Step) {
  return (
    <section className="grid grid-cols-1 overflow-clip items-start gap-x-[6vw] gap-y-10 border-t px-gutter py-[clamp(4rem,8vw,7.5rem)] md:grid-cols-[1fr_1.7fr]">
      <div className="md:sticky md:top-28">
        <h2 className="headline text-title">{title}</h2>
        <p className="mt-5 max-w-[38ch] text-lg text-muted-foreground">{text}</p>
        <ul className="mt-6 max-w-[42ch]">
          {points.map((point) => (
            <li key={point} className="border-t py-3.5">
              {point}
            </li>
          ))}
        </ul>
      </div>
      <Image src={picture} alt={alt} 
        sizes="(max-width: 700px) 170vw, (max-width: 960px) 90vw, 58vw"
        // A wide screen would be too small to read on a phone, so its right side runs off the edge there.
        className={cn('rounded-2xl shadow-lifted', picture.width > picture.height && 'max-sm:w-[170vw] max-sm:max-w-none')}
      />
    </section>
  );
}

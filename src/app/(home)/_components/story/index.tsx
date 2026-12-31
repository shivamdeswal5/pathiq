'use client';

import Image, { getImageProps } from 'next/image';
import { ButtonLink } from '@/components/ui/button-link';
import { SITE } from '@/config/site';
import reportOnPaper from '@/images/report-paper.png';
import reportOnPhone from '@/images/report-phone.webp';
import { cn } from '@/lib/utils';
import { ResultCard } from './_components/result-card';
import { SCENES } from './story.constants';
import { useStory } from './use-story';

/** What stands beside the words of a scene. The keys are the numbers of the scenes. */
const THINGS = {
  4: {
    className: 'live:landscape:top-1/2 live:landscape:right-gutter live:landscape:w-[min(37vw,33.75rem)] live:landscape:-translate-y-1/2 live:portrait:inset-x-gutter live:portrait:top-20',
    content: <ResultCard />,
  },
  5: {
    className: 'live:landscape:top-[9.5vh] live:landscape:right-[12vw] live:portrait:inset-x-gutter live:portrait:top-20',
    content: (
      <Image
        src={reportOnPaper}
        alt="A signed report on A4 paper. The low hemoglobin is marked, the other results lie in the normal zone."
        sizes="(orientation: portrait) 90vw, 50vw"
        className="rounded-md shadow-lifted live:landscape:h-[104vh] live:landscape:w-auto live:landscape:max-w-none live:portrait:mx-auto live:portrait:max-h-[calc(100svh-19rem)] live:portrait:w-auto"
      />
    ),
  },
  6: {
    className: 'live:top-[52%] short:live:top-[57%] live:left-[57%] live:-translate-y-1/2 live:portrait:top-[37%] live:portrait:left-1/2 live:portrait:-translate-x-1/2',
    content: (
      <Image
        src={reportOnPhone}
        alt="The same report on the patient’s phone. The result outside normal comes first."
        sizes="22rem"
        className="max-w-72 rounded-[2.5rem] border-9 border-foreground shadow-lifted live:h-[min(80vh,47.5rem)] live:w-auto live:max-w-none live:portrait:h-[50vh]"
      />
    ),
  },
} as const;

const POSTER = { alt: 'A nurse prepares to take blood from a patient’s arm.', fetchPriority: 'high', loading: 'eager', quality: 85 } as const;
const { props: widePoster } = getImageProps({ ...POSTER, src: '/story/poster-wide.webp', width: 1920, height: 1080, sizes: '95vw' });
const { props: tallPoster } = getImageProps({ ...POSTER, src: '/story/poster-tall.webp', width: 1200, height: 1296, sizes: '92vw' });

/**
 * One tube, followed through a lab's morning. The words are ordinary page text; `useStory` moves them, the film and the 3D tube with
 * the scroll. Everything marked `live:` is for that version. Without it, the scenes stand below each other.
 */
export function Story() {
  const { section, isStill } = useStory();

  return (
    <section ref={section} data-still={isStill || undefined} className="relative live:h-[1120vh]">
      <div data-stage className="group/stage max-sm:pb-10 live:sticky live:top-0 live:h-lvh live:overflow-clip live:pb-0">
        <canvas aria-hidden className="absolute inset-0 hidden size-full live:block" />

        <div className="relative grid items-center gap-8 px-gutter pt-24 pb-16 landscape:grid-cols-[1fr_1.1fr] live:static live:block live:p-0">
          <picture
            data-poster
            className="overflow-hidden rounded-[1.625rem] group-data-playing/stage:invisible landscape:order-2 live:absolute live:landscape:top-23 live:landscape:right-gutter live:landscape:left-[47%] live:landscape:h-[calc(100lvh-8rem)] live:portrait:inset-x-gutter live:portrait:top-21 live:portrait:h-[clamp(7.5rem,95svh-26rem,46svh)]"
          >
            <source media="(orientation: portrait)" srcSet={tallPoster.srcSet} sizes={tallPoster.sizes} />
            {/* The two pictures differ, so this is a plain img; Next.js still makes the sizes. */}
            <img {...widePoster} alt={POSTER.alt} className="size-full object-cover landscape:object-[28%_50%] portrait:object-[15%_50%]" />
          </picture>
          <div
            data-text
            className="live:absolute live:left-gutter live:landscape:top-1/2 live:landscape:w-[min(38vw,36rem)] live:landscape:-translate-y-1/2 short:live:top-[57%] live:portrait:right-gutter live:portrait:bottom-[calc(100lvh-100svh+4svh)]"
          >
            <h1 className="headline text-display portrait:text-[clamp(2.75rem,14vw,6rem)]">Your lab, off&nbsp;paper.</h1>
            <p className="mt-5 max-w-[34ch] text-[clamp(1.0625rem,1.4vw,1.3125rem)] text-muted-foreground max-sm:mt-3 short:mt-2 short:text-base">
              From the label on the tube to a report the patient can read. Made for independent labs with a small team.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 max-sm:mt-4 short:mt-3">
              <ButtonLink href={SITE.signUpUrl}>Start free</ButtonLink>
              <ButtonLink href="/sample-report" variant="quiet">
                See a sample report
              </ButtonLink>
            </div>
          </div>
        </div>

        {SCENES.map(({ time, title, text, isOverFilm }, index) => {
          const scene = index + 1;
          const thing = scene in THINGS ? THINGS[scene as keyof typeof THINGS] : null;
          return (
            <div key={title} className={cn('grid items-center gap-8 px-gutter py-12 landscape:grid-cols-2 live:static live:block live:p-0', isOverFilm && 'hidden live:block')}>
              <div
                data-text
                className={cn(
                  'live:absolute live:left-gutter live:opacity-0 live:landscape:w-[min(36vw,33.75rem)] live:portrait:right-gutter live:portrait:bottom-[calc(100lvh-100svh+4svh)]',
                  isOverFilm ? 'text-white live:landscape:bottom-[11vh]' : 'live:landscape:top-1/2 live:landscape:-translate-y-1/2 short:live:top-[57%]',
                )}
              >
                {time && <p className={cn('mb-3.5', !isOverFilm && 'text-primary')}>{time}</p>}
                <h2 className="headline text-title">{title}</h2>
                <p className={cn('mt-5 max-w-[34ch] text-[clamp(1.0625rem,1.4vw,1.3125rem)] max-sm:mt-3', !isOverFilm && 'text-muted-foreground')}>{text}</p>
              </div>
              {thing && (
                <div data-scene={scene} className={cn('live:invisible live:absolute', thing.className)}>
                  {thing.content}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

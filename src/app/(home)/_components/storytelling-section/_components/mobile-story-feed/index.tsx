'use client';

import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { STORY_ACTS } from '../../storytelling-section.constants';
import { ActSimulationView } from '../act-simulation-view';

export function MobileStoryFeed() {
  return (
    <div className="lg:hidden pb-20 space-y-6">
      <Container>
        <div className="space-y-6">
          {STORY_ACTS.map((act) => (
            <article
              key={act.id}
              className="rounded-2xl border border-[#20344D] bg-[#09111B] overflow-hidden shadow-xl"
            >
              <div className="relative h-56 sm:h-64 w-full">
                <Image
                  src={act.previewImage}
                  alt={act.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09111B] via-[#09111B]/25 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#09111B]/80 border border-[#20344D] text-[10px] font-mono text-[#17C9B0]">
                  {act.timecode}
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#17C9B0] font-semibold">
                    {act.time} • {act.period}
                  </span>
                  <span className="text-slate-400">{act.routeHint}</span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-[#F4F5F2] leading-snug">
                    {act.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{act.description}</p>
                </div>

                <ActSimulationView actId={act.id} />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}

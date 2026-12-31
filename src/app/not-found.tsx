import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ui/button-link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="px-gutter pt-[clamp(8rem,14vw,12rem)] pb-[clamp(5rem,11vw,10rem)]">
      <h1 className="headline max-w-[14ch] text-title">There is no page here.</h1>
      <p className="mt-6 max-w-[44ch] text-lg text-muted-foreground">The address may be old or have a typing mistake.</p>
      <ButtonLink href="/" className="mt-7">
        Go to the first page
      </ButtonLink>
    </div>
  );
}

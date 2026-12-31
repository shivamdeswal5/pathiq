import Link from 'next/link';
import { ButtonLink } from '@/components/ui/button-link';
import { SITE } from '@/config/site';
import { PageLink } from './_components/page-link';
import { PhoneMenu } from './_components/phone-menu';
import { PAGES } from './site-header.constants';

/** Stays on top. While the film plays under it (`data-film` is set by the story) it is a light haze, so the menu stays readable. Never fully solid: Chrome then cuts the bottom off the 3D picture. */
export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 flex h-18 short:h-14 items-center gap-6 bg-background/98 bg-linear-to-b from-background/90 via-background/70 to-transparent px-gutter transition-colors in-data-film:bg-transparent">
      <Link href="/" className="mr-auto text-[1.375rem] font-bold tracking-tight">
        {SITE.name}
      </Link>
      <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
        {PAGES.map(({ href, label }) => (
          <PageLink key={href} href={href} className="py-3 underline-offset-[6px] hover:underline aria-[current]:underline">
            {label}
          </PageLink>
        ))}
        <a href={SITE.signInUrl} className="py-3 underline-offset-[6px] hover:underline">
          Sign in
        </a>
      </nav>
      <ButtonLink href={SITE.signUpUrl}>Start free</ButtonLink>
      <PhoneMenu />
    </header>
  );
}

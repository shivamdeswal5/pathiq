'use client';

import { useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE } from '@/config/site';
import { PAGES } from '../../site-header.constants';
import { PageLink } from '../page-link';

/** The browser's own popover: Escape, a tap outside and the focus work without code. Only a tap on a link has to close it. */
export function PhoneMenu() {
  const menu = useRef<HTMLDivElement>(null);
  const close = () => menu.current?.hidePopover();

  return (
    <>
      <button type="button" popoverTarget="phone-menu" aria-label="Open the menu" className="-mr-3 flex size-12 items-center justify-center md:hidden">
        <Menu className="size-6" />
      </button>
      <div ref={menu} id="phone-menu" popover="auto" className="m-0 h-dvh max-h-none overflow-y-auto w-full max-w-none bg-deep px-gutter text-white">
        <button type="button" onClick={close} aria-label="Close the menu" className="-mr-3 ml-auto flex h-18 w-12 items-center justify-center">
          <X className="size-6" />
        </button>
        <nav aria-label="Main" className="flex flex-col">
          {PAGES.map(({ href, label }) => (
            <PageLink key={href} href={href} onClick={close} className="headline border-b border-white/15 py-5 text-heading aria-[current]:text-mint">
              {label}
            </PageLink>
          ))}
          <a href={SITE.signInUrl} className="headline py-5 text-heading">
            Sign in
          </a>
        </nav>
      </div>
    </>
  );
}

'use client';

import type { ComponentProps } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** A link in the menu that shows which page is open. */
export function PageLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  return <Link href={href} aria-current={usePathname() === href ? 'page' : undefined} {...props} />;
}

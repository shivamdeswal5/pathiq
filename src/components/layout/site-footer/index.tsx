import Link from 'next/link';
import { ButtonLink } from '@/components/ui/button-link';
import { SITE } from '@/config/site';
import { TRIAL_DAYS } from '@/lib/pricing';
import { PAGES } from '../site-header/site-header.constants';

const LEGAL_PAGES = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/refund-policy', label: 'Refunds' },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-deep px-gutter pt-[clamp(5rem,10vw,9.5rem)] pb-10 text-white">
      <h2 className="headline text-[clamp(3rem,9vw,9.5rem)]">Your lab, off&nbsp;paper.</h2>
      <p className="mt-7 max-w-[44ch] text-lg text-deep-muted">
        Free for {TRIAL_DAYS} days, for labs in India. In another country? Tell us about your lab, and we tell you when we can open there.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <ButtonLink href={SITE.signUpUrl}>Start free</ButtonLink>
        <ButtonLink href="/contact" variant="quiet">
          Tell us about your lab
        </ButtonLink>
      </div>
      <nav aria-label="All pages" className="mt-[9vw] flex flex-wrap gap-x-7 border-t border-white/15 pt-6 text-deep-muted">
        {[...PAGES, ...LEGAL_PAGES].map(({ href, label }) => (
          <Link key={href} href={href} className="py-2.5 underline-offset-[6px] hover:text-white hover:underline">
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}

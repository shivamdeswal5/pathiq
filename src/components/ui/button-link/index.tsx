import type { ComponentProps } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const VARIANTS = {
  mint: 'bg-mint text-foreground hover:bg-mint-hover',
  quiet: 'text-current underline decoration-1 underline-offset-[6px] hover:decoration-2',
} as const;

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: keyof typeof VARIANTS;
}

/** A link that looks like a button. Mint is the one main step of a page; the second choice is `quiet`. */
export function ButtonLink({ variant = 'mint', className, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn('inline-flex min-h-12 items-center rounded-lg font-semibold transition-colors', variant === 'mint' && 'px-5.5', VARIANTS[variant], className)}
      {...props}
    />
  );
}

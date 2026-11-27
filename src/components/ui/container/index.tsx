import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'narrow' | 'wide';
}

export function Container({ className, size = 'default', children, ...props }: ContainerProps) {
  const sizes = {
    narrow: 'max-w-5xl',
    default: 'max-w-7xl',
    wide: 'max-w-(--breakpoint-2xl)',
  };

  return (
    <div
      className={cn('mx-auto px-4 sm:px-6 lg:px-8 w-full', sizes[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}

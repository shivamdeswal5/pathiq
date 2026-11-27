'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FloatingActionOption {
  id: string;
  label: string;
  icon?: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}

interface FloatingActionMenuProps {
  options: readonly FloatingActionOption[];
  className?: string;
  triggerLabel?: string;
}

export function FloatingActionMenu({
  options,
  className,
  triggerLabel = 'Open quick actions',
}: FloatingActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className={cn('fixed bottom-6 right-5 sm:right-8 z-40', className)}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: 10, y: 12, filter: 'blur(8px)' }
            }
            animate={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: 10, y: 12, filter: 'blur(8px)' }
            }
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="absolute bottom-14 right-0 mb-2 flex flex-col items-end gap-2"
          >
            {options.map((option, index) => {
              const itemClasses =
                'min-h-[44px] inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#101D2D]/95 hover:bg-[#152538] text-[#F4F5F2] border border-[#20344D] hover:border-[#17C9B0]/60 shadow-xl backdrop-blur-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer';

              return (
                <motion.div
                  key={option.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
                  transition={{ duration: 0.22, delay: prefersReducedMotion ? 0 : index * 0.04 }}
                >
                  {option.href ? (
                    <a
                      href={option.href}
                      target={option.external ? '_blank' : undefined}
                      rel={option.external ? 'noopener noreferrer' : undefined}
                      onClick={() => setIsOpen(false)}
                      className={itemClasses}
                    >
                      {option.icon}
                      <span>{option.label}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        option.onClick?.();
                        setIsOpen(false);
                      }}
                      className={itemClasses}
                    >
                      {option.icon}
                      <span>{option.label}</span>
                    </button>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={triggerLabel}
        className="w-12 h-12 rounded-full bg-[#17C9B0] hover:bg-[#2be0c6] text-[#101D2D] shadow-2xl shadow-[#17C9B0]/30 border border-[#6FE7D6]/60 flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
      >
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { type: 'spring', stiffness: 320, damping: 20 }
          }
          className="inline-flex items-center justify-center"
        >
          <Plus className="w-6 h-6 stroke-[2.5]" />
        </motion.span>
      </button>
    </div>
  );
}

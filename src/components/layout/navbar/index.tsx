'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { config } from '@/config/site';

const NAV_LINKS = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Product', href: '/#product' },
  { label: 'Workflow', href: '/workflow' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Contact', href: '/contact' },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-50 w-full glass-header-navy border-b border-[#20344D]/80 text-[#F4F5F2] transition-colors">
      <Container>
        <div className="h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#152538] border border-[#20344D] p-1 flex items-center justify-center group-hover:border-[#17C9B0]/60 transition-colors">
              <Image
                src="/logo.svg"
                alt="Pathiq Logo"
                width={26}
                height={26}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-[#F4F5F2] group-hover:text-[#17C9B0] transition-colors">
                pathiq
              </span>
              <span className="text-[10px] text-[#17C9B0] font-mono tracking-[0.18em] -mt-1 font-medium uppercase">
                LabOS
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors py-1 hover:text-[#17C9B0]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={`${config.appUrl}/login`}
              className="px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-[#F4F5F2] transition-colors"
            >
              Sign In
            </a>

            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#101D2D] bg-[#17C9B0] hover:bg-[#2be0c6] rounded-lg transition-all"
            >
              <span>See how it works</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-slate-300 hover:text-[#F4F5F2] cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle Navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#20344D] space-y-3">
            <div className="flex flex-col space-y-1 text-sm font-medium text-slate-200">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-lg hover:bg-[#152538]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-3 border-t border-[#20344D] flex flex-col gap-2">
              <a
                href={`${config.appUrl}/login`}
                className="min-h-[44px] inline-flex items-center justify-center rounded-lg border border-[#20344D] text-sm font-medium text-slate-200"
              >
                Sign In to Workstation
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#17C9B0] text-[#101D2D] text-sm font-semibold"
              >
                <span>See how it works</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </Container>

      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="h-[2px] w-full bg-[#17C9B0] origin-left"
          style={{ scaleX: scrollYProgress }}
        />
      )}
    </header>
  );
}

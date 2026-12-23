'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { config } from '@/config/site';

export function Footer() {
  return (
    <footer className="bg-[#0B1522] border-t border-[#20344D] pt-16 pb-12 text-slate-300 text-sm">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#20344D]">
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#152538] border border-[#20344D] p-1 flex items-center justify-center">
                <Image
                  src="/logo.svg"
                  alt="Pathiq Logo"
                  width={26}
                  height={26}
                  className="object-contain"
                />
              </div>
              <span className="font-display font-bold text-lg text-[#F4F5F2] tracking-tight">
                pathiq
              </span>
            </Link>

            <p className="text-slate-400 leading-relaxed max-w-sm text-sm">
              Operating system for independent diagnostic laboratories. Moving standalone pathology
              centers from paper registers to cohesive digital operations.
            </p>

            <div className="flex items-center gap-2 text-[#17C9B0] text-xs font-mono">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Designed for Indian Diagnostic Reality</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-[#F4F5F2] uppercase tracking-wider text-xs font-mono">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#how-it-works" className="hover:text-[#17C9B0] transition-colors">
                  See how it works
                </Link>
              </li>
              <li>
                <Link href="/#product" className="hover:text-[#17C9B0] transition-colors">
                  Workstation Showcase
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#17C9B0] transition-colors">
                  Transparent Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#17C9B0] transition-colors">
                  Contact &amp; Onboarding
                </Link>
              </li>
              <li>
                <a href={`${config.appUrl}/login`} className="hover:text-[#17C9B0] transition-colors">
                  Sign In to Workstation
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-[#F4F5F2] uppercase tracking-wider text-xs font-mono">
              Legal &amp; Policy
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/terms" className="hover:text-[#17C9B0] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#17C9B0] transition-colors">
                  Privacy Policy (DPDP Act)
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#17C9B0] transition-colors">
                  Cancellation &amp; Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-xs">
          <div>&copy; {new Date().getFullYear()} Pathiq Health Technologies. All rights reserved.</div>
          <div className="font-mono text-slate-400">pathiq.in</div>
        </div>
      </Container>
    </footer>
  );
}

import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { FloatingDock } from '@/components/layout/floating-dock';
import { ChapterRail, type ChapterItem } from '@/components/animations';
import { Hero } from '@/app/(home)/_components/hero-section';
import { StorytellingSuite } from '@/app/(home)/_components/storytelling-section';
import { ProductShowcaseSection } from '@/app/(home)/_components/product-showcase-section';
import { BusinessIntelligenceSection } from '@/app/(home)/_components/business-intelligence-section';
import { LabNetworkSection } from '@/app/(home)/_components/lab-network-section';
import { GrowthHorizonSection } from '@/app/(home)/_components/growth-horizon-section';
import { PricingSection } from '@/components/shared/pricing-section';
import { RoiCalculator } from '@/app/(home)/_components/roi-calculator';
import { Comparison } from '@/app/(home)/_components/comparison-section';
import { FaqSection } from '@/components/shared/faq-section';
import { CtaSection } from '@/components/shared/cta-section';

const LANDING_CHAPTERS: readonly ChapterItem[] = [
  { id: 'hero', code: '01', label: 'Hero' },
  { id: 'how-it-works', code: '02', label: 'Clinical Film' },
  { id: 'product', code: '03', label: 'Studio' },
  { id: 'economics', code: '04', label: 'Economics' },
  { id: 'network', code: '05', label: 'Network' },
  { id: 'pricing', code: '06', label: 'Pricing' },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#09111B] text-[#F4F5F2]">
      <Navbar />
      <ChapterRail chapters={LANDING_CHAPTERS} />
      <main className="flex-1">
        <Hero />
        <StorytellingSuite />
        <ProductShowcaseSection />
        <BusinessIntelligenceSection />
        <LabNetworkSection />
        <GrowthHorizonSection />
        <PricingSection />
        <RoiCalculator />
        <Comparison />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
      <FloatingDock />
    </div>
  );
}

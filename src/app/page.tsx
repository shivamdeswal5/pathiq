import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { FloatingDock } from '@/components/layout/floating-dock';
import { ChapterRail, type ChapterItem } from '@/components/animations';
import { Hero } from '@/features/hero';
import { StorytellingSuite } from '@/features/storytelling';
import { ProductShowcaseSection } from '@/features/product-showcase';
import { BusinessIntelligenceSection } from '@/features/business-intelligence';
import { LabNetworkSection } from '@/features/lab-network';
import { GrowthHorizonSection } from '@/features/growth-horizon';
import { PricingSection } from '@/features/pricing';
import { RoiCalculator } from '@/features/roi-calculator';
import { Comparison } from '@/features/comparison';
import { FaqSection } from '@/features/faq';
import { CtaSection } from '@/features/cta';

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

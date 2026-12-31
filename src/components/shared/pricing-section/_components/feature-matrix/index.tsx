import { Fragment } from 'react';
import { Check, Minus } from 'lucide-react';
import { formatInr, PRICING_PLANS } from '@/lib/pricing';

interface FeatureRow {
  name: string;
  starter: string | boolean;
  growth: string | boolean;
  scale: string | boolean;
}

const [STARTER, GROWTH, SCALE] = PRICING_PLANS;
const inIndianDigits = (count: number) => count.toLocaleString('en-IN');

/** Which plan includes what: the same as `feature_entitlements` in the backend. */
const matrixSections: { title: string; features: FeatureRow[] }[] = [
  {
    title: 'Limits',
    features: [
      {
        name: 'Samples a month',
        starter: inIndianDigits(STARTER.maxMonthlySamples),
        growth: inIndianDigits(GROWTH.maxMonthlySamples),
        scale: inIndianDigits(SCALE.maxMonthlySamples),
      },
      { name: 'Staff accounts', starter: `${STARTER.maxStaff}`, growth: `${GROWTH.maxStaff}`, scale: `${SCALE.maxStaff}` },
    ],
  },
  {
    title: 'Samples and results',
    features: [
      { name: 'Barcode stickers (50×25mm, Code 128)', starter: true, growth: true, scale: true },
      { name: 'Finding a sample with a USB barcode scanner', starter: true, growth: true, scale: true },
      { name: 'Low, high and critical results marked', starter: true, growth: true, scale: true },
      { name: 'Tests sent to other laboratories', starter: false, growth: true, scale: true },
      { name: 'Home collections', starter: false, growth: false, scale: true },
    ],
  },
  {
    title: 'Reports',
    features: [
      { name: 'Printing on your own letterhead', starter: true, growth: true, scale: true },
      { name: 'PDF reports on WhatsApp', starter: true, growth: true, scale: true },
      { name: 'Staff titles as you write them (no forced “Dr.”)', starter: true, growth: true, scale: true },
      { name: 'AI draft remarks, checked by your pathologist', starter: true, growth: true, scale: true },
      { name: 'Results page for patients in Hindi and English', starter: true, growth: true, scale: true },
    ],
  },
  {
    title: 'Money',
    features: [
      { name: 'Patient bills and payments', starter: true, growth: true, scale: true },
      { name: 'Referring doctors, with reports on time', starter: true, growth: true, scale: true },
      { name: 'Expenses and profit', starter: false, growth: true, scale: true },
    ],
  },
  {
    title: 'Help',
    features: [
      { name: 'Priority support', starter: false, growth: false, scale: true },
    ],
  },
];

function RenderValue({ val }: { val: string | boolean }) {
  if (typeof val === 'boolean') {
    return val ? (
      <Check className="w-4.5 h-4.5 text-teal-600 font-bold mx-auto" />
    ) : (
      <Minus className="w-4.5 h-4.5 text-slate-300 mx-auto" />
    );
  }
  return <span className="font-semibold text-slate-800 text-sm">{val}</span>;
}

export function FeatureMatrix() {
  return (
    <div className="mt-16 space-y-6">
      <div className="text-center space-y-2">
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
          Complete Feature Comparison Matrix
        </h3>
        <p className="text-sm sm:text-base text-[#475569] max-w-xl mx-auto">
          Detailed breakdown of diagnostic, clinical, hardware, and billing capabilities across each tier.
        </p>
      </div>

      <div className="overflow-x-auto border border-[#D8DCD3] rounded-2xl bg-white shadow-xs">
        <table className="w-full text-left border-collapse min-w-[650px] text-sm">
          <thead>
            <tr className="bg-[#F9FAF8] border-b border-[#E1E4DD] font-bold text-[#334155]">
              <th className="py-4 px-5 w-2/5 text-sm">Capability Specification</th>
              <th className="py-4 px-5 text-center w-1/5 text-sm">Starter ({formatInr(STARTER.monthlyPrice)})</th>
              <th className="py-4 px-5 text-center w-1/5 bg-[#101D2D] text-[#17C9B0] text-sm">
                Growth ({formatInr(GROWTH.monthlyPrice)})
              </th>
              <th className="py-4 px-5 text-center w-1/5 text-sm">Scale ({formatInr(SCALE.monthlyPrice)})</th>
            </tr>
          </thead>
          <tbody>
            {matrixSections.map((sec, secIdx) => (
              <Fragment key={secIdx}>
                <tr className="bg-[#F4F5F2] border-y border-[#E1E4DD]">
                  <td
                    colSpan={4}
                    className="py-3 px-5 font-bold text-[#0F172A] uppercase tracking-wider text-xs font-mono"
                  >
                    {sec.title}
                  </td>
                </tr>
                {sec.features.map((feat, featIdx) => (
                  <tr
                    key={featIdx}
                    className="border-b border-[#E1E4DD]/70 hover:bg-[#F9FAF8] transition-colors"
                  >
                    <td className="py-3.5 px-5 font-medium text-[#0F172A]">{feat.name}</td>
                    <td className="py-3.5 px-5 text-center">
                      <RenderValue val={feat.starter} />
                    </td>
                    <td className="py-3.5 px-5 text-center bg-[#E6F8F5]/45 border-x border-[#D8DCD3]">
                      <RenderValue val={feat.growth} />
                    </td>
                    <td className="py-3.5 px-5 text-center">
                      <RenderValue val={feat.scale} />
                    </td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

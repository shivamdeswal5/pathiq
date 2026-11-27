import { Fragment } from 'react';
import { Check, Minus } from 'lucide-react';

interface FeatureRow {
  name: string;
  starter: string | boolean;
  growth: string | boolean;
  scale: string | boolean;
}

const matrixSections: { title: string; features: FeatureRow[] }[] = [
  {
    title: 'Accession Intake & Barcode Printing',
    features: [
      {
        name: 'Monthly Registered Sample Limit',
        starter: '600 Samples',
        growth: '2,000 Samples',
        scale: 'Unlimited',
      },
      {
        name: 'Staff & Technician Accounts',
        starter: '2 Accounts',
        growth: '5 Accounts',
        scale: 'Unlimited',
      },
      {
        name: '50×25mm Thermal Barcode Printing (Code-128)',
        starter: true,
        growth: true,
        scale: true,
      },
      {
        name: 'Direct USB / Bluetooth Barcode Scanner Intake',
        starter: false,
        growth: true,
        scale: true,
      },
      {
        name: 'Multi-Counter Cash Drawers & Shifts',
        starter: false,
        growth: true,
        scale: true,
      },
    ],
  },
  {
    title: 'Clinical Diagnostics & Formats',
    features: [
      {
        name: 'Pre-Printed Stationery Margin Calibration (In-Lab Print)',
        starter: true,
        growth: true,
        scale: true,
      },
      {
        name: 'NMC / NABL Compliant Staff Titles (No forced Dr.)',
        starter: true,
        growth: true,
        scale: true,
      },
      {
        name: 'Out-of-Range Panic Value Flagging (LOW/HIGH)',
        starter: true,
        growth: true,
        scale: true,
      },
      {
        name: 'Dynamic Multi-Page Overflow Protection',
        starter: true,
        growth: true,
        scale: true,
      },
      {
        name: 'Outsourced / Reference Lab Sample Tracking',
        starter: false,
        growth: true,
        scale: true,
      },
    ],
  },
  {
    title: 'Delivery, Doctor Referrals & Billing',
    features: [
      {
        name: '1-Click WhatsApp PDF Report Dispatch',
        starter: true,
        growth: true,
        scale: true,
      },
      {
        name: 'Doctor Referral Commission & PnL Ledger',
        starter: false,
        growth: true,
        scale: true,
      },
      {
        name: 'Section 194H TDS Payout Statements',
        starter: false,
        growth: true,
        scale: true,
      },
      {
        name: 'Automated Patient Tax Invoicing (GST)',
        starter: true,
        growth: true,
        scale: true,
      },
      {
        name: 'Dedicated Home Collection Booking Workstation',
        starter: false,
        growth: false,
        scale: true,
      },
    ],
  },
  {
    title: 'AI Intelligence & Patient Communication',
    features: [
      {
        name: '✨ AI Clinical Impression Assistant (NMC Act 2019 Aligned)',
        starter: true,
        growth: true,
        scale: true,
      },
      {
        name: '✨ Bilingual Smart Health Summary (Hindi & English)',
        starter: true,
        growth: true,
        scale: true,
      },
      {
        name: 'WhatsApp Layperson Explainer with Doctor Direction',
        starter: true,
        growth: true,
        scale: true,
      },
      {
        name: 'Deterministic Fallback Engine (Zero Downtime / Offline)',
        starter: true,
        growth: true,
        scale: true,
      },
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
              <th className="py-4 px-5 text-center w-1/5 text-sm">Starter (₹499)</th>
              <th className="py-4 px-5 text-center w-1/5 bg-[#101D2D] text-[#17C9B0] text-sm">
                Growth (₹999)
              </th>
              <th className="py-4 px-5 text-center w-1/5 text-sm">Scale (₹1,999)</th>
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

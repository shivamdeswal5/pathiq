'use client';

import { Users2, MessageCircle } from 'lucide-react';

const doctors = [
  { name: 'Dr. A. Sharma, MBBS, MD', clinic: 'Sharma Multispecialty Clinic', patients: 18, waiting: 2, onTime: '17 of 18' },
  { name: 'Dr. V. Gupta, DGO', clinic: 'Gupta Maternity Nursing Home', patients: 11, waiting: 1, onTime: '11 of 11' },
  { name: 'Dr. Neha Verma, BAMS', clinic: 'Verma Health Clinic', patients: 7, waiting: 0, onTime: '7 of 7' },
];

export function ReferringDoctorsView() {
  return (
    <div className="space-y-4">
      {/* Context Banner */}
      <div className="p-3 bg-cyan-50/70 rounded-xl border border-cyan-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-100 text-cyan-800">
            <Users2 className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-cyan-950">
              Doctors who send you patients
            </div>
            <div className="text-[11px] text-cyan-800">
              Keep them with good service: reports on time, and a phone call when a result is critical.
            </div>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-cyan-100 text-cyan-900 font-mono font-bold text-[10px]">
          SAMPLE DATA
        </span>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-2xs">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-mono text-[11px]">
              <th className="py-2.5 px-3">Referring Doctor &amp; Clinic</th>
              <th className="py-2.5 px-3 text-center">Patients This Month</th>
              <th className="py-2.5 px-3 text-center">Waiting for a Report</th>
              <th className="py-2.5 px-3 text-right">Reports on Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono">
            {doctors.map(({ name, clinic, patients, waiting, onTime }) => (
              <tr key={name} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-2.5 px-3 font-sans">
                  <div className="font-bold text-slate-900">{name}</div>
                  <div className="text-[10px] text-slate-500 font-mono">{clinic}</div>
                </td>
                <td className="py-2.5 px-3 text-center font-bold text-slate-800">{patients}</td>
                <td className="py-2.5 px-3 text-center text-slate-700">{waiting}</td>
                <td className="py-2.5 px-3 text-right font-extrabold text-teal-800">{onTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-600 font-mono text-[11px]">
          <MessageCircle className="w-4 h-4 text-teal-700" />
          <span>Phone or WhatsApp a doctor in one click</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs font-bold text-slate-900">
          <span>No commission accounts</span>
        </div>
      </div>
    </div>
  );
}

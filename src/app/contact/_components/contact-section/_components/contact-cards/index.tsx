import { Mail, MessageCircle } from 'lucide-react';
import { config } from '@/config/site';

export function ContactCards() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl p-6 sm:p-7 border border-emerald-200 bg-emerald-50/50 space-y-4 shadow-xs">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-slate-900">
          <MessageCircle className="w-5 h-5 text-emerald-700" />
          WhatsApp
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">Ask a question or arrange a video call. You talk to the people who build Pathiq.</p>
        <a
          href={config.getWhatsAppUrl('Hi Pathiq, I run a pathology lab and want to learn more')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
        >
          Chat on WhatsApp
        </a>
      </div>

      {config.supportEmail && (
        <div className="rounded-2xl p-6 sm:p-7 border border-slate-200 bg-white space-y-2 shadow-xs">
          <h2 className="flex items-center gap-2.5 text-lg font-bold text-slate-900">
            <Mail className="w-5 h-5 text-teal-700" />
            Email
          </h2>
          <a href={`mailto:${config.supportEmail}`} className="text-sm font-bold text-teal-800 hover:underline">
            {config.supportEmail}
          </a>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { SelectField } from '@/components/form/select-field';
import { TextareaField } from '@/components/form/textarea-field';
import { TextField } from '@/components/form/text-field';
import { config } from '@/config/site';
import { toWhatsAppMessage } from './inquiry-form.formatter';
import { inquirySchema, type InquiryValues } from './inquiry-form.schema';

const VOLUME_OPTIONS = inquirySchema.shape.samplesPerDay.options.map((label) => ({ value: label, label }));

/** Writes the visitor's details into a WhatsApp message. Nothing is stored; the visitor sends the message themselves. */
export function InquiryForm() {
  const [chatUrl, setChatUrl] = useState<string | null>(null);
  const { control, handleSubmit } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { labName: '', contactName: '', phone: '', city: '', samplesPerDay: '20 to 75', notes: '' },
  });

  const submit = handleSubmit((values) => {
    const url = config.getWhatsAppUrl(toWhatsAppMessage(values));
    window.open(url, '_blank', 'noopener,noreferrer');
    setChatUrl(url);
  });

  return (
    <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
      <div className="space-y-2 border-b border-slate-100 pb-4">
        <h2 className="text-2xl font-bold tracking-tight">Tell us about your lab</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          We help you set up your tests, prices and letterhead. The button opens WhatsApp with your details filled in.
        </p>
      </div>

      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField name="labName" control={control} label="Lab name" autoComplete="organization" required />
          <TextField name="contactName" control={control} label="Your name" autoComplete="name" required />
          <TextField name="phone" control={control} label="WhatsApp number" type="tel" inputMode="tel" autoComplete="tel" required />
          <TextField name="city" control={control} label="City" autoComplete="address-level2" required />
        </div>
        <SelectField name="samplesPerDay" control={control} label="Samples a day" options={VOLUME_OPTIONS} />
        <TextareaField name="notes" control={control} label="Anything else we should know" rows={3} />
        <button
          type="submit"
          className="w-full py-3.5 px-5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
        >
          <Send className="w-4.5 h-4.5" />
          Continue on WhatsApp
        </button>
        {chatUrl && (
          <p role="status" className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
            Press send in WhatsApp so that we receive your message.{' '}
            <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">
              WhatsApp did not open?
            </a>
          </p>
        )}
      </form>
    </div>
  );
}

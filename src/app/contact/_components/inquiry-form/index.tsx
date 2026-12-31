'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { SelectField } from '@/components/form/select-field';
import { TextField } from '@/components/form/text-field';
import { TextareaField } from '@/components/form/textarea-field';
import { sendInquiry } from '@/features/inquiries/send-inquiry/send-inquiry.service';
import { toInquiry } from './inquiry-form.formatter';
import { inquirySchema, SAMPLES_PER_DAY, type InquiryValues } from './inquiry-form.schema';

const EMPTY: InquiryValues = { name: '', labName: '', country: '', email: '', phone: '', samplesPerDay: 'UP_TO_20', message: '' };

export function InquiryForm() {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<InquiryValues>({ resolver: zodResolver(inquirySchema), defaultValues: EMPTY });

  const submit = handleSubmit((values) => sendInquiry(toInquiry(values)).catch((error: Error) => setError('root', { message: error.message })));

  if (isSubmitSuccessful) {
    return (
      // The long form is gone, so the page moves to the answer.
      <div ref={(answer) => answer?.focus()} tabIndex={-1} role="status" className="scroll-mt-28 rounded-3xl bg-signed-wash p-8 outline-none">
        <h2 className="headline text-heading text-signed">We have your message.</h2>
        <p className="mt-4 text-lg">We read every message ourselves and answer by email.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-3xl bg-card p-[clamp(1.25rem,3vw,2.5rem)] shadow-lifted sm:grid-cols-2">
      <TextField name="name" control={control} label="Your name" autoComplete="name" required />
      <TextField name="labName" control={control} label="Name of your lab" autoComplete="organization" required />
      <TextField name="country" control={control} label="Country" autoComplete="country-name" required />
      <SelectField name="samplesPerDay" control={control} label="Samples a day" options={SAMPLES_PER_DAY} />
      <TextField name="email" control={control} label="Email" type="email" autoComplete="email" required />
      <TextField name="phone" control={control} label="Phone or WhatsApp" type="tel" autoComplete="tel" hint="With the country code" />
      <TextareaField
        name="message"
        control={control}
        label="What do you use now, and what should be better?"
        rows={4}
        className="sm:col-span-2"
      />
      <div className="space-y-4 sm:col-span-2">
        {errors.root && (
          <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-destructive">
            {errors.root.message}
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-12 cursor-pointer rounded-lg bg-mint px-5.5 font-semibold transition-colors hover:bg-mint-hover disabled:cursor-default disabled:opacity-60"
        >
          {isSubmitting ? 'Sending…' : 'Send'}
        </button>
        <p className="text-sm text-muted-foreground">Please write nothing about your patients. We use these details only to answer you.</p>
      </div>
    </form>
  );
}

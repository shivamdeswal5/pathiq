import type { InquiryValues } from './inquiry-form.schema';

export const toWhatsAppMessage = ({ labName, contactName, phone, city, samplesPerDay, notes }: InquiryValues): string =>
  [
    'Hello Pathiq, I would like to set up my laboratory.',
    `Lab: ${labName}`,
    `Name: ${contactName}`,
    `Mobile: ${phone}`,
    `City: ${city}`,
    `Samples a day: ${samplesPerDay}`,
    notes && `Notes: ${notes}`,
  ]
    .filter(Boolean)
    .join('\n');

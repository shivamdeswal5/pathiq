import { z } from 'zod';

export const SAMPLES_PER_DAY = [
  { value: 'UP_TO_20', label: 'Up to 20' },
  { value: 'FROM_20_TO_50', label: '20 to 50' },
  { value: 'FROM_50_TO_100', label: '50 to 100' },
  { value: 'OVER_100', label: 'More than 100' },
] as const;

export const inquirySchema = z.object({
  name: z.string().trim().min(1, 'Enter your name').max(120, 'Use at most 120 characters'),
  labName: z.string().trim().min(1, 'Enter the name of your lab').max(160, 'Use at most 160 characters'),
  country: z.string().trim().min(1, 'Enter your country').max(80, 'Use at most 80 characters'),
  email: z.string().trim().email('Enter an email address, for example name@lab.com'),
  phone: z.string().trim().max(30, 'Use at most 30 characters'),
  samplesPerDay: z.enum(['UP_TO_20', 'FROM_20_TO_50', 'FROM_50_TO_100', 'OVER_100']),
  message: z.string().trim().max(2000, 'Use at most 2000 characters'),
});

export type InquiryValues = z.infer<typeof inquirySchema>;

import { z } from 'zod';
import { INDIAN_MOBILE_MESSAGE, toIndianMobile } from '@/lib/phone';

export const inquirySchema = z.object({
  labName: z.string().trim().min(2, 'Enter the name of your lab'),
  contactName: z.string().trim().min(2, 'Enter your name'),
  phone: z.string().refine((phone) => toIndianMobile(phone) !== null, INDIAN_MOBILE_MESSAGE),
  city: z.string().trim().min(2, 'Enter your city'),
  samplesPerDay: z.enum(['Up to 20', '20 to 75', '75 to 380', 'More than 380']),
  notes: z.string().trim().max(1000, 'Use at most 1000 characters'),
});

export type InquiryValues = z.infer<typeof inquirySchema>;

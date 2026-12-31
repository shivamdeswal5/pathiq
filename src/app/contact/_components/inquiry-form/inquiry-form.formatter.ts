import type { SendInquiryRequest } from '@/features/inquiries/send-inquiry/send-inquiry.interface';
import type { InquiryValues } from './inquiry-form.schema';

/** Leaves out what the visitor left empty. */
export const toInquiry = ({ phone, message, ...rest }: InquiryValues): SendInquiryRequest => ({
  ...rest,
  phone: phone || undefined,
  message: message || undefined,
});

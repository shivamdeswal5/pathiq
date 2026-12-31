/** The body of POST /website/inquiries (labOS-service, SendInquiryDto). */
export interface SendInquiryRequest {
  name: string;
  labName: string;
  country: string;
  email: string;
  phone?: string;
  samplesPerDay: 'UP_TO_20' | 'FROM_20_TO_50' | 'FROM_50_TO_100' | 'OVER_100';
  message?: string;
}

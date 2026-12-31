import { SITE } from '@/config/site';
import type { SendInquiryRequest } from './send-inquiry.interface';

const TOO_MANY_REQUESTS = 429;

/** The only request this website makes, so it needs no HTTP library. Rejects with a message that visitors can read. */
export async function sendInquiry(inquiry: SendInquiryRequest): Promise<void> {
  const response = await fetch(`${SITE.apiUrl}/website/inquiries`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(inquiry),
  }).catch(() => {
    throw new Error('The connection was lost, so your message may not have reached us. Check your internet, then send it again.');
  });
  if (response.status === TOO_MANY_REQUESTS) throw new Error('Too many tries in a short time. Wait a minute, then send it again.');
  if (!response.ok) throw new Error('Something went wrong on our side, and your message was not sent. Please try again in a minute.');
}

// Next.js puts these in at build time, and only when each is written out in full.
const appUrl = process.env.NEXT_PUBLIC_APP_URL;
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

// Stops the build: a website whose main button leads nowhere must not go online.
if (!appUrl || !apiUrl || !siteUrl) {
  throw new Error('Set NEXT_PUBLIC_APP_URL, NEXT_PUBLIC_API_URL and NEXT_PUBLIC_SITE_URL (see .env.example)');
}

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export const SITE = {
  name: 'Pathiq',
  url: siteUrl,
  apiUrl,
  signUpUrl: `${appUrl}/signup`,
  signInUrl: `${appUrl}/login`,
  /** Shown only when set: a number or an address that nobody reads must not be on the site. */
  whatsappUrl: whatsappNumber ? `https://wa.me/${whatsappNumber}` : null,
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || null,
} as const;

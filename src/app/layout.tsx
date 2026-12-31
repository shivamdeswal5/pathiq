import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { SITE } from '@/config/site';
import { schibstedGrotesk } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: your lab, off paper`, template: `%s | ${SITE.name}` },
  description: 'From the label on the tube to a signed report the patient can read. Software for independent diagnostic labs with a small team.',
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#eef3f3' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // Browser extensions change these two tags before React starts.
    <html lang="en" className={schibstedGrotesk.variable} suppressHydrationWarning>
      <body className="bg-background font-sans text-foreground antialiased" suppressHydrationWarning>
        <a href="#content" className="sr-only z-20 rounded-lg bg-deep px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to the content
        </a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

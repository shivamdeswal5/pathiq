import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Inter, Manrope } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll-provider';
import { config } from '@/lib/config';
import { PRICING_PLANS } from '@/lib/pricing';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const SITE_URL = config.siteUrl;

export const viewport: Viewport = {
  themeColor: '#101D2D',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: 'Pathiq LabOS — Your Lab Deserves Better Than Paper',
  description:
    'A clinical laboratory operating system built for independent diagnostic labs. Sample registration, 50×25mm thermal barcodes, calibrated letterhead reporting, referral tracking, outsourced test workflows, and diagnostic P&L.',
  keywords: [
    'pathology lab software',
    'diagnostic lab management system',
    'LIMS India',
    'thermal barcode printer 50x25mm',
    'letterhead alignment software',
    'whatsapp lab report delivery',
    'outsourced reference lab tracking',
    'pathology billing software India',
  ],
  authors: [{ name: 'Pathiq Health Technologies' }],
  creator: 'Pathiq',
  publisher: 'Pathiq',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    title: 'Pathiq LabOS — Operating System for Independent Diagnostic Labs',
    description:
      'Replace handwritten registers with 50×25mm barcodes, letterhead-calibrated reporting, outsourced test merging, and transparent lab economics.',
    siteName: 'Pathiq',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Pathiq Diagnostic Laboratory Operating System',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pathiq LabOS — Operating System for Independent Diagnostic Labs',
    description:
      'Digital sample intake, letterhead-aligned reports, outsourced test tracking, and lab profitability in one cohesive system.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: SITE_URL,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Pathiq LabOS',
  applicationCategory: 'HealthCareApplication',
  operatingSystem: 'Web Browser',
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'INR',
    lowPrice: String(PRICING_PLANS[0].monthlyPrice),
    highPrice: String(PRICING_PLANS[PRICING_PLANS.length - 1].monthlyPrice),
    offerCount: String(PRICING_PLANS.length),
  },
  description:
    'Laboratory operations platform built for independent diagnostic centers moving from paper registers to digital workflows.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#101D2D] text-[#F4F5F2] font-sans antialiased selection:bg-[#17C9B0] selection:text-[#101D2D]"
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}

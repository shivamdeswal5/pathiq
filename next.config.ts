import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  // 85 is for the large picture at the top of the home page.
  images: { qualities: [75, 85] },
  redirects: async () => [
    { source: '/workflow', destination: '/how-it-works', permanent: true },
    // The QR code on the sample report. Real reports open in the app, which has its own address.
    { source: '/v/:token', destination: '/sample-report', permanent: true },
  ],
};

export default nextConfig;

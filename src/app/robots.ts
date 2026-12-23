import type { MetadataRoute } from 'next';
import { config } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = config.siteUrl;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

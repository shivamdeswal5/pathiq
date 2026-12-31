import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';

const PATHS = ['', '/how-it-works', '/sample-report', '/pricing', '/contact', '/privacy', '/terms', '/refund-policy'];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${SITE.url}${path}` }));
}

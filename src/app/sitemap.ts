import type { MetadataRoute } from 'next';
import { getPublicSitePaths } from '@/lib/site-map';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  // Keep the existing homepage canonical, and omit fabricated last-modified dates.
  return getPublicSitePaths().map(path => ({ url: path === '/' ? SITE_URL : `${SITE_URL}${path}` }));
}

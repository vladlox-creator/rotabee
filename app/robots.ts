import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/content';

export default function robots(): MetadataRoute.Robots {
  const disallow = ['/api/', '/pricing/success', '/pricing/cancelled', '/pricing/unavailable'];
  return { rules: { userAgent: '*', allow: '/', disallow }, sitemap: `${SITE.url}/sitemap.xml` };
}

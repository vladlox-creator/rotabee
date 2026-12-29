import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/content';
import { GUIDES } from '@/lib/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/try', '/pricing', '/guides', ...GUIDES.map((g) => `/guides/${g.slug}`), '/contact', '/privacy'];
  return paths.map((p) => ({ url: `${SITE.url}${p}` }));
}

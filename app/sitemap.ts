import type { MetadataRoute } from 'next';
import { SEGMENTS, SITE, STORIES } from '@/lib/content';
import { GUIDES } from '@/lib/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/features', '/try', '/start', '/pricing', '/customers', '/customers/reviews', '/guides', '/changelog', '/demo', '/contact', '/privacy', '/terms',
    '/vs/spreadsheets', ...SEGMENTS.map((s) => `/for/${s.slug}`), ...STORIES.map((s) => `/customers/${s.slug}`), ...GUIDES.map((g) => `/guides/${g.slug}`)];
  return paths.map((p) => ({ url: `${SITE.url}${p}` }));
}

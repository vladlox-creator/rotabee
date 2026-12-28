import { ogCard, OG_SIZE } from '@/lib/ogCard';
import { STORIES } from '@/lib/content';

export const alt = 'A Rotabee example story';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () => STORIES.map((s) => ({ slug: s.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = STORIES.find((x) => x.slug === slug)!;
  return ogCard(`Example story · ${s.business}`, s.headline);
}

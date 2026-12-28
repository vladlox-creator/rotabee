import { ogCard, OG_SIZE } from '@/lib/ogCard';
import { GUIDES } from '@/lib/guides';

export const alt = 'A Rotabee guide';
export const size = OG_SIZE;
export const contentType = 'image/png';
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug)!;
  return ogCard(`Guide · ${g.tag}`, g.title);
}

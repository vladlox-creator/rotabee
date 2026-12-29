import Notice from '@/components/Notice';

export const metadata = { title: 'You\'re in', robots: { index: false } };
// Reads the business name from the address, so render per visit
export const instant = false;

export default async function Success({ searchParams }: PageProps<'/pricing/success'>) {
  const { business } = await searchParams;
  const name = typeof business === 'string' ? business : '';
  return (
    <Notice tone="good" title="You're in. Welcome to Rotabee." links={[[name ? `/try?business=${encodeURIComponent(name)}` : '/try', 'Build your first rota']]}>
      <p>This was a test: Rotabee is a demo, so nothing was charged and no receipt will come.</p>
      <p>Next, paste last week&apos;s rota into the builder and fix what&apos;s changed.</p>
    </Notice>
  );
}

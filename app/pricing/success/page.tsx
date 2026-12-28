import Notice from '@/components/Notice';

export const metadata = { title: 'You\'re in', robots: { index: false } };
// Reads the business name from the address, so render per visit
export const instant = false;

export default async function Success({ searchParams }: PageProps<'/pricing/success'>) {
  const { business } = await searchParams;
  const name = typeof business === 'string' ? business : '';
  return (
    <Notice tone="good" title="You're in. Welcome to Rotabee." links={[[name ? `/try?business=${encodeURIComponent(name)}` : '/try', 'Build your first rota'], ['/demo', 'Book an onboarding call']]}>
      <p>Your plan is active and the receipt is on its way to your email.</p>
      <p>Next, paste last week&apos;s rota into the builder and fix what&apos;s changed. It takes about ten minutes.</p>
    </Notice>
  );
}

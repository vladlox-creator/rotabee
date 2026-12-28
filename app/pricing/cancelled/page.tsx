import Notice from '@/components/Notice';

export const metadata = { title: 'Checkout cancelled', robots: { index: false } };

export default function Cancelled() {
  return (
    <Notice tone="neutral" title="No problem, nothing was charged." links={[['/pricing', 'Back to pricing'], ['/contact', 'Ask us a question']]}>
      <p>You left checkout before paying. If something wasn&apos;t clear, send us a message.</p>
    </Notice>
  );
}

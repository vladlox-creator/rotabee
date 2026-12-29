import Notice from '@/components/Notice';

export const metadata = { title: 'Checkout unavailable', robots: { index: false } };

export default function Unavailable() {
  return (
    <Notice tone="warn" title="Checkout couldn't start." links={[['/pricing', 'Back to pricing'], ['/try', 'Try the rota']]}>
      <p>We couldn&apos;t reach the payment page just now. Nothing was charged. Please try again in a minute.</p>
      <p className="text-base">Developers: check <code className="font-mono">STRIPE_SECRET_KEY</code> (it must start with <code className="font-mono">sk_test_</code>) and the server log.</p>
    </Notice>
  );
}

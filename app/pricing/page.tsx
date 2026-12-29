import type { Metadata } from 'next';
import Link from 'next/link';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { INCLUDED, PLANS, PRICE_FAQ } from '@/lib/content';
import { money } from '@/lib/money';
import { LOCAL_MODE } from '@/lib/store';

export const metadata: Metadata = {
  title: 'Pricing: £9 a month, or £29 for up to three places',
  alternates: { canonical: '/pricing' },
  description: 'Two Rotabee plans that differ only in size: £9 a month for one café or shop, £29 for up to three. Staff don\'t pay.',
};

// Without a Stripe test key there is nothing to subscribe to, so the button isn't shown
const CAN_PAY = LOCAL_MODE || Boolean(process.env.STRIPE_SECRET_KEY?.startsWith('sk_test_'));

export default function Pricing() {
  return (
    <div className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 md:space-y-20">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Rotabee', applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
        offers: PLANS.map((p) => ({ '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'GBP' })),
      }} />
      <header className="max-w-3xl space-y-4">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">£9 a month, or £29 for up to three places</h1>
        <p className="text-lg text-muted">Both plans do exactly the same things. Try the rota first, for as long as you like. {!CAN_PAY && 'This is a demo, so there is nothing to buy yet.'}</p>
      </header>

      <ul className="grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-2">
        {PLANS.map((p) => (
          <li key={p.id} className="border-line p-6 max-md:not-first:border-t sm:p-10 md:not-first:border-l">
            <h2 className="text-lg font-semibold">{p.name}</h2>
            <p className="mt-1 font-display text-6xl font-extrabold tabular-nums tracking-tight">{money(p.price)}<span className="font-sans text-base font-medium tracking-normal text-muted"> a month</span></p>
            <p className="mt-4 text-lg">{p.sites}<br />{p.staff}</p>
            {CAN_PAY && (
              <form action="/api/checkout" method="post" className="mt-5">
                <input type="hidden" name="plan" value={p.id} />
                <button className="btn btn-secondary">Subscribe to {p.name}</button>
              </form>
            )}
          </li>
        ))}
      </ul>

      <section className="grid gap-6 md:grid-cols-[0.6fr_1fr] md:gap-14">
        <h2 className="font-display text-3xl font-extrabold tracking-tight">What&apos;s in both</h2>
        <dl className="space-y-5">
          {INCLUDED.map(([t, d]) => (
            <div key={t} className="grid gap-x-6 sm:grid-cols-[120px_1fr]"><dt className="font-semibold">{t}</dt><dd className="text-muted">{d}</dd></div>
          ))}
        </dl>
      </section>

      <section className="grid gap-6 md:grid-cols-[0.6fr_1fr] md:gap-14">
        <div className="space-y-3">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">About the price</h2>
          <p className="text-muted">Prices are before VAT. <Link href="/contact" className="font-semibold text-ink underline underline-offset-4 hover:text-honey-ink">Write to us</Link> about anything else.</p>
        </div>
        <Faq items={PRICE_FAQ} schema />
      </section>
    </div>
  );
}

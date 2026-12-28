import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PLANS } from '@/lib/content';
import { money } from '@/lib/money';
import { LOCAL_MODE } from '@/lib/store';
import { startTestSubscription } from './actions';

export const metadata: Metadata = { title: 'Test checkout', robots: { index: false } };

// Both paid plans are prerendered, so waiting for params costs nothing
export const instant = false;
export const generateStaticParams = () => PLANS.filter((p) => p.price !== null).map((p) => ({ plan: p.id }));

const input = 'w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-base outline-none transition-colors focus:border-honey';

// Stands in for Stripe while testing on this computer. It never asks for card details.
export default async function TestCheckout({ params }: PageProps<'/pricing/checkout/[plan]'>) {
  const { plan: id } = await params;
  const plan = PLANS.find((p) => p.id === id && p.price !== null);
  if (!plan || !LOCAL_MODE) notFound();

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr]">
      <aside className="space-y-5 rounded-3xl bg-strong p-7 text-on-strong">
        <p className="eyebrow eyebrow-dark">Your plan</p>
        <h1 className="font-display text-3xl font-extrabold">Rotabee {plan.name}</h1>
        <p className="font-display text-5xl font-extrabold tabular-nums">{money(plan.price!)}<span className="font-sans text-base font-medium text-on-strong/70">/month</span></p>
        <ul className="space-y-2 text-on-strong/85">
          {[`${plan.sites}, ${plan.staff.toLowerCase()}`, ...plan.features].map((f) => (
            <li key={f} className="flex gap-2"><span className="text-honey" aria-hidden="true">✓</span>{f}</li>
          ))}
        </ul>
        <p className="border-t border-on-strong/15 pt-4 text-sm text-on-strong/70">Billed monthly. Cancel anytime from your settings.</p>
      </aside>

      <form action={startTestSubscription} className="space-y-5 rounded-3xl border border-line bg-surface p-7">
        <input type="hidden" name="plan" value={plan.id} />
        <div className="rounded-2xl bg-honey-soft p-4 text-ui text-honey-ink">
          <strong>Test checkout.</strong> Stripe isn&apos;t connected on this computer, so this page stands in for it. There are no card fields and nothing is charged. The subscription shows up in the local inbox.
          <Link href="/inbox" className="mt-2 flex min-h-11 items-center font-bold underline underline-offset-2">Open the inbox →</Link>
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="co-email" className="font-semibold">Email for the receipt</label>
          <input id="co-email" name="email" type="email" required autoComplete="email" className={input} />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="co-business" className="font-semibold">Business name</label>
          <input id="co-business" name="business" required autoComplete="organization" className={input} />
        </div>
        <button className="btn btn-primary w-full">Start test subscription</button>
        <Link href="/pricing/cancelled" className="btn btn-secondary w-full">Cancel</Link>
      </form>
    </div>
  );
}

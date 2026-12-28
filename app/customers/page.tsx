import type { Metadata } from 'next';
import Link from 'next/link';
import CallToAction from '@/components/CallToAction';
import CustomersTabs from '@/components/CustomersTabs';
import { STORIES } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Example stories: cafés, bakeries and shops',
  alternates: { canonical: '/customers' },
  description: 'Illustrative examples of how a café, a two-site bakery and a bike shop could use Rotabee. The businesses and numbers are fictional.',
};

export default function Customers() {
  return (
    <>
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
        <CustomersTabs current="stories" />
        <header className="max-w-2xl space-y-3">
          <p className="eyebrow">Example stories</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">How a rota week can change</h1>
          <p className="rounded-2xl bg-honey-soft px-4 py-3 text-ui text-honey-ink"><strong>Illustrative examples.</strong> These businesses, people and numbers are fictional, written to show typical situations. They are not customer results.</p>
        </header>
        <ul className="grid gap-5 md:grid-cols-3">
          {STORIES.map((s) => (
            <li key={s.slug}>
              <Link href={`/customers/${s.slug}`} className="group flex h-full flex-col gap-4 rounded-3xl border border-line bg-surface p-6 transition-shadow hover:shadow-card">
                <p className="eyebrow">{s.kind} · {s.place}</p>
                <h2 className="font-display text-2xl font-extrabold leading-tight">{s.business}</h2>
                <p className="flex-1 text-muted">{s.headline}</p>
                <p className="rounded-2xl bg-sunken p-4">
                  <span className="block text-sm text-muted">{s.numbers[0].label}</span>
                  <span className="font-display text-lg font-extrabold tabular-nums">{s.numbers[0].before} → <strong className="font-medium text-leaf-ink">{s.numbers[0].after}</strong></span>
                </p>
                <span className="font-semibold group-hover:text-honey-ink">Read the story →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <CallToAction />
    </>
  );
}

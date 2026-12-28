import type { Metadata } from 'next';
import Link from 'next/link';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import SavingsCalculator from '@/components/SavingsCalculator';
import { BILLING_FAQ, COMPARE, PLANS } from '@/lib/content';
import { money } from '@/lib/money';

export const metadata: Metadata = {
  title: 'Pricing: staff rota software from £9 a month',
  alternates: { canonical: '/pricing' },
  description: 'Rotabee plans from £9 a month, with no per-person fees. Staff use the app for free, and there\'s no contract.',
};

export default function Pricing() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6">
      <header className="max-w-2xl space-y-3">
        <p className="eyebrow">Pricing</p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">One price per plan. No per-person fees.</h1>
        <p className="text-lg text-muted">Each plan covers a set number of sites and staff. Every plan starts with 14 days free and no card, then it&apos;s monthly with no contract.</p>
      </header>

      {/* Subgrid rows: name, price, features and button line up across all three cards */}
      <ul className="grid gap-x-5 gap-y-10 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr_auto]">
        {PLANS.map((p) => {
          const popular = p.id === 'team';
          return (
            <li key={p.id} className={`reveal relative grid gap-5 lg:grid-rows-subgrid rounded-3xl border bg-surface p-7 lg:row-span-4 ${popular ? 'border-honey shadow-card ring-1 ring-honey' : 'border-line'}`}>
              {popular && <span className="absolute -top-3 left-7 rounded-full bg-honey px-3 py-1 text-xs font-bold text-on-honey">Most popular</span>}
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-extrabold">{p.name}</h2>
                <p className="text-muted">{p.blurb}</p>
              </div>
              <p className="flex items-baseline gap-1.5 font-display text-4xl font-extrabold tabular-nums">
                {p.price === null ? 'Custom' : <>{money(p.price)}<span className="font-sans text-base font-medium text-muted">/month</span></>}
              </p>
              <ul className="space-y-2.5 text-ui">
                {[`${p.sites}, ${p.staff.toLowerCase()}`, ...p.features].map((f) => (
                  <li key={f} className="flex gap-2"><span className="text-leaf-ink" aria-hidden="true">✓</span>{f}</li>
                ))}
              </ul>
              {p.price === null ? (
                <Link href="/demo" className="btn btn-secondary w-full">Book a call</Link>
              ) : (
                <div className="space-y-1">
                  <Link href="/start" className={`btn w-full ${popular ? 'btn-primary' : 'btn-secondary'}`}>Start 14-day trial</Link>
                  <form action="/api/checkout" method="post">
                    <input type="hidden" name="plan" value={p.id} />
                    <button className="min-h-11 w-full text-ui font-semibold text-muted underline underline-offset-2 hover:text-ink">Skip the trial and subscribe</button>
                  </form>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <section id="savings" className="scroll-mt-28 space-y-6">
        <div className="max-w-2xl space-y-3">
          <p className="eyebrow">Savings calculator</p>
          <h2 className="font-display text-4xl font-extrabold tracking-tight">What could you save?</h2>
          <p className="text-lg text-muted">Move the sliders to match your business. It suggests a plan and shows the year&apos;s difference after paying for it.</p>
        </div>
        <SavingsCalculator />
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl font-extrabold tracking-tight">Compare plans</h2>
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface" tabIndex={0} role="region" aria-label="Comparison table">
          <table className="w-full text-left text-sm sm:min-w-[560px] sm:text-ui">
            <thead className="border-b border-line text-xs font-bold uppercase tracking-wider text-honey-ink">
              <tr><th className="px-2.5 py-3 sm:p-4 font-medium" scope="col"><span className="sr-only">Feature</span></th>{PLANS.map((p) => <th key={p.id} scope="col" className="px-2.5 py-3 sm:p-4 font-medium">{p.name}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMPARE.map(([label, ...cells]) => (
                <tr key={label}>
                  <th scope="row" className="px-2.5 py-3 sm:p-4 font-medium">{label}</th>
                  {cells.map((c, i) => <td key={i} className={`px-2.5 py-3 sm:p-4 tabular-nums ${c === '—' ? 'text-muted' : ''}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted">Prices in pounds, before VAT.</p>
      </section>

      <section aria-labelledby="data-title" className="space-y-6">
        <div className="max-w-2xl space-y-3">
          <p className="eyebrow">Your staff&apos;s data</p>
          <h2 id="data-title" className="font-display text-3xl font-extrabold tracking-tight">You&apos;re trusting us with other people&apos;s details</h2>
          <p className="text-muted">Names, phone numbers and hours aren&apos;t only yours to think about. The short version of our <Link href="/privacy" className="font-semibold text-ink underline underline-offset-2">privacy policy</Link>:</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {[
            ['Who holds what', 'You decide what goes in, and we only use it to run Rotabee for you. We never sell it, or market to your staff.'],
            ['Where it lives', 'Stored in the EU and encrypted, in transit and at rest. Access by our team is limited and logged.'],
            ['Taking it with you', "Ask for a copy as a CSV at any time. When you close your account, it's deleted after 30 days, except invoices the law says we keep."],
          ].map(([t, d]) => (
            <li key={t} className="rounded-2xl border border-line bg-surface p-5"><p className="font-bold">{t}</p><p className="mt-1 text-ui text-muted">{d}</p></li>
          ))}
        </ul>
      </section>

      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Rotabee', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, iOS, Android',
        offers: PLANS.filter((p) => p.price !== null).map((p) => ({ '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'GBP' })),
      }} />
      <section className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-3 text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Billing questions</h2>
          <p className="text-muted">The short version of our <Link href="/terms#billing" className="font-semibold text-ink underline underline-offset-2">terms</Link>. Anything else, <Link href="/contact" className="font-semibold text-ink underline underline-offset-2">ask us</Link>.</p>
        </div>
        <Faq items={BILLING_FAQ} schema />
      </section>
    </div>
  );
}

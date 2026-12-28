import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from './ContactForm';
import { SITE } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Contact: pricing, moving apps or how it works',
  description: 'Questions about Rotabee pricing, moving from another rota app, or how it all works? Send us a message and the team will read it.',
  alternates: { canonical: '/contact' },
};

// Quicker routes than writing in, for the most common reasons people get in touch
const ROUTES: [string, string, string][] = [
  ['/try', 'See it with your own rota', 'Try it now, no sign-up'],
  ['/pricing', 'Check what it costs', 'Plans from £9 a month'],
  ['/#faq', 'Common questions', 'Swaps, staff without phones, cancelling'],
];

export default function Contact() {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.5fr]">
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="eyebrow">Contact</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">Ask us anything</h1>
          <p className="text-lg text-muted">Pricing for a group, moving from another app, or just how it works.</p>
          <p className="rounded-2xl bg-honey-soft px-4 py-3 text-ui text-honey-ink"><strong>Demo site.</strong> Rotabee is fictional, so the reply times below are examples and nobody will answer as Rotabee.</p>
        </div>

        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-line bg-surface p-4">
            <dt className="text-sm text-muted">We reply within</dt>
            <dd className="font-display text-2xl font-extrabold">1 working day</dd>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <dt className="text-sm text-muted">Support hours</dt>
            <dd className="font-display text-2xl font-extrabold">Mon–Sat</dd>
            <dd className="text-sm text-muted">8:00–18:00 UK time</dd>
          </div>
        </dl>

        <div className="space-y-2">
          <p className="font-bold">Might be quicker</p>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {ROUTES.map(([href, title, text]) => (
              <li key={href}>
                <Link href={href} className="flex min-h-16 items-center justify-between gap-4 px-4 py-3 hover:bg-sunken">
                  <span><span className="block font-semibold">{title}</span><span className="text-sm text-muted">{text}</span></span>
                  <span aria-hidden="true" className="text-muted">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-muted">Prefer email? Write to <span className="select-all font-semibold text-ink">{SITE.email}</span></p>
      </div>
      <ContactForm />
    </div>
  );
}

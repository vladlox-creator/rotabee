import Faq from '@/components/Faq';
import type { Metadata } from 'next';
import Link from 'next/link';
import LocalBooking from './LocalBooking';
import { LOCAL_MODE } from '@/lib/store';

export const metadata: Metadata = {
  title: 'Book a free 20-minute demo with your own rota',
  alternates: { canonical: '/demo' },
  description: 'A free 20-minute call where we build your real rota in Rotabee with you, so you can see how your own week would look before you decide.',
};

// Cal.com's public booking page works as a plain iframe: no script or account SDK needed
const CAL = process.env.NEXT_PUBLIC_CAL_LINK; // e.g. "rotabee/demo"
const calUrl = `https://cal.com/${CAL}`;

// The call really runs in this order, so the agenda is numbered by minute
const AGENDA: [string, string, string][] = [
  ['0–3 min', 'Hello', 'Your business, your team, and what\'s hard about the rota today.'],
  ['3–12 min', 'Your rota, rebuilt', 'Share last week\'s spreadsheet or a photo of the paper rota, and we build it in Rotabee as you watch.'],
  ['12–17 min', 'The staff side', 'Swaps, open shifts and holiday requests, from a phone.'],
  ['17–20 min', 'Questions and price', 'What it costs for your sites, with no sales script and no follow-up spam.'],
];

const FACTS = ['20 minutes', 'Video call, camera optional', 'Free, no card needed'];

const QUESTIONS: [string, string][] = [
  ['Do I need to prepare anything?', 'Only last week\'s rota, in whatever form it\'s in. A photo of a whiteboard works.'],
  ['Can my manager join?', 'Yes. Add their email when you get the confirmation and we\'ll invite them.'],
  ['What if I need to move it?', 'Every confirmation email has a link to pick a new time, up to an hour before.'],
];

export default function Demo() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
      <header className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div className="space-y-4">
          <p className="eyebrow">Book a call</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Bring your rota. Leave with it built.</h1>
          <p className="text-lg text-muted">For groups and chains. On one or a few sites? You don&apos;t need a call: <Link href="/start" className="font-semibold text-ink underline underline-offset-2">find the right plan</Link>.</p>
        </div>
        <ul className="flex flex-wrap gap-2 lg:justify-end">
          {FACTS.map((f) => <li key={f} className="rounded-full border border-line bg-surface px-4 py-2 text-ui font-semibold">{f}</li>)}
        </ul>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        {CAL ? (
          <div className="space-y-3">
            <iframe
              src={`${calUrl}?embed=true`}
              title="Pick a time for your Rotabee demo"
              loading="lazy"
              className="h-[680px] w-full rounded-3xl border border-line bg-surface"
            />
            <p className="text-sm text-muted">
              Calendar not loading? <a href={calUrl} className="font-semibold text-ink underline underline-offset-2">Open the booking page</a> in a new tab.
            </p>
          </div>
        ) : LOCAL_MODE ? (
          <LocalBooking />
        ) : (
          <div className="grid min-h-80 place-content-center gap-3 rounded-3xl border border-dashed border-line bg-surface p-8 text-center">
            <p className="font-display text-2xl font-extrabold">The booking calendar isn&apos;t connected yet</p>
            <p className="text-muted">Until it is, <a href="/contact" className="font-semibold text-ink underline underline-offset-2">send us a message</a> and we&apos;ll reply with times.</p>
          </div>
        )}

        <aside className="space-y-6">
          <section className="rounded-3xl bg-strong p-6 text-on-strong">
            <h2 className="font-display text-xl font-extrabold">How the 20 minutes go</h2>
            <ol className="mt-5 space-y-5 border-l-2 border-honey/50 pl-5">
              {AGENDA.map(([time, title, text]) => (
                <li key={time} className="relative">
                  <span aria-hidden="true" className="absolute -left-[27px] top-1.5 size-3 rounded-full bg-honey" />
                  <p className="font-mono text-xs tabular-nums text-honey">{time}</p>
                  <p className="font-bold">{title}</p>
                  <p className="text-ui text-on-strong/75">{text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="flex gap-4 rounded-3xl border border-line bg-surface p-5">
            <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-2xl bg-leaf-soft font-display text-xl font-extrabold text-leaf-ink">MC</span>
            <div>
              <p className="font-bold">You&apos;ll talk to Maya Chen</p>
              <p className="text-ui text-muted">Co-founder. Ran a café in Leeds for six years and built the first Rotabee rota on a napkin. Maya is fictional: this is a demo site, so no call takes place.</p>
            </div>
          </section>

          <section className="space-y-1 rounded-3xl border border-line bg-surface p-5">
            <h2 className="mb-2 font-bold">Before you book</h2>
            <Faq items={QUESTIONS} compact />
          </section>
        </aside>
      </div>
    </div>
  );
}

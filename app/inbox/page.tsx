import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { revalidatePath } from 'next/cache';
import { clearEntries, LOCAL_MODE, readEntries, type Entry, type Kind } from '@/lib/store';

export const metadata: Metadata = { title: 'Inbox', robots: { index: false } };
// Render the whole page per visit instead of streaming a placeholder first
export const instant = false;

const SECTIONS: { kind: Kind; title: string; empty: string; fields: [string, string][] }[] = [
  { kind: 'trials', title: 'Free trials', empty: 'Go through the Start free steps.', fields: [['plan', 'Plan'], ['business', 'Business'], ['sites', 'Sites'], ['staff', 'Staff']] },
  { kind: 'subscriptions', title: 'Test subscriptions', empty: 'Start a plan on the Pricing page.', fields: [['plan', 'Plan'], ['price', 'Price'], ['business', 'Business'], ['email', 'Email']] },
  { kind: 'bookings', title: 'Demo bookings', empty: 'Book a time on the Book a demo page.', fields: [['when', 'When'], ['name', 'Name'], ['email', 'Email']] },
  { kind: 'messages', title: 'Contact messages', empty: 'Send a message from the Contact page.', fields: [['name', 'Name'], ['email', 'Email'], ['business', 'Business'], ['message', 'Message']] },
];

async function clearAll() {
  'use server';
  if (LOCAL_MODE) await clearEntries();
  revalidatePath('/inbox');
}

// Testing on this computer only: what payments, emails and bookings would have sent
export default async function Inbox() {
  if (!LOCAL_MODE) notFound();
  await connection(); // read the files on every visit, not once at build time
  const data = await Promise.all(SECTIONS.map((s) => readEntries(s.kind)));
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-16 sm:px-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <p className="eyebrow">Local test mode</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">Inbox</h1>
          <p className="max-w-xl text-lg text-muted">Stripe, email and Cal.com aren&apos;t connected on this computer, so what they would have received lands here. It&apos;s saved in <code className="font-mono text-base">.data/</code> and never leaves this machine.</p>
        </div>
        <form action={clearAll}><button className="btn btn-secondary">Clear all</button></form>
      </header>
      {SECTIONS.map((s, i) => <Section key={s.kind} {...s} entries={data[i]} />)}
    </div>
  );
}

function Section({ title, empty, fields, entries }: (typeof SECTIONS)[number] & { entries: Entry[] }) {
  return (
    <section className="space-y-3">
      <h2 className="flex items-center gap-3 font-display text-2xl font-extrabold">
        {title} <span className="rounded-full bg-sunken px-2.5 py-0.5 text-sm font-bold tabular-nums text-muted">{entries.length}</span>
      </h2>
      {entries.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line-strong p-5 text-muted">Nothing yet. {empty}</p>
      ) : (
        <ul className="space-y-3">
          {entries.map((e) => (
            <li key={e.id} className="rounded-2xl border border-line bg-surface p-5">
              <p className="mb-3 text-sm text-muted">{new Date(e.at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</p>
              <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[120px_1fr]">
                {fields.filter(([k]) => e[k]).map(([k, label]) => (
                  <div key={k} className="contents">
                    <dt className="font-semibold">{label}</dt>
                    <dd className="min-w-0 whitespace-pre-wrap break-words text-muted">{e[k]}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

'use client';

import { useState } from 'react';
import { KINDS, type Kind, type Review } from '@/lib/reviews';

const date = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// Filter chips plus a masonry wall; featured reviews get a bigger quote
export default function ReviewWall({ reviews }: { reviews: Review[] }) {
  const [kind, setKind] = useState<Kind | 'All'>('All');
  const shown = kind === 'All' ? reviews : reviews.filter((r) => r.kind === kind);

  return (
    <div className="space-y-8">
      <div role="group" aria-label="Filter by business type" className="flex flex-wrap gap-2">
        {(['All', ...KINDS] as const).map((k) => {
          const count = k === 'All' ? reviews.length : reviews.filter((r) => r.kind === k).length;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={`press inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-ui font-semibold ${kind === k ? 'border-ink bg-ink text-paper' : 'border-line-strong bg-surface hover:border-muted'}`}
            >
              {k}<span className={`text-xs tabular-nums ${kind === k ? 'text-paper/70' : 'text-muted'}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">{shown.length} reviews shown</p>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {shown.map((r) => (
          <li key={r.name + r.date} className={`mb-4 break-inside-avoid rounded-3xl border p-6 ${r.feature ? 'border-honey bg-honey-soft' : 'border-line bg-surface'}`}>
            <p className="text-honey-ink" aria-label={`${r.stars} out of 5 stars`}>
              {'★'.repeat(r.stars)}<span className="text-muted">{'☆'.repeat(5 - r.stars)}</span>
            </p>
            <blockquote className={`mt-3 ${r.feature ? 'font-display text-xl font-semibold leading-snug' : 'text-[16px]'}`}>{r.text}</blockquote>
            <footer className="mt-5 flex items-center gap-3">
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-sunken font-display text-sm font-extrabold">
                {r.name.split(' ').map((p) => p[0]).join('')}
              </span>
              <span className="min-w-0 text-sm leading-snug">
                <span className="block font-bold">{r.name}</span>
                <span className="block text-muted">{r.role}, {r.business}</span>
              </span>
            </footer>
            <p className="mt-4 flex justify-between border-t border-line pt-3 text-xs font-semibold text-muted">
              <span>{r.kind}</span><time dateTime={r.date}>{date(r.date)}</time>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

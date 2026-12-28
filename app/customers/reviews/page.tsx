import type { Metadata } from 'next';
import CallToAction from '@/components/CallToAction';
import CustomersTabs from '@/components/CustomersTabs';
import ReviewWall from './ReviewWall';
import { REVIEWS } from '@/lib/reviews';

export const metadata: Metadata = {
  title: 'Sample reviews: how a review page could look',
  alternates: { canonical: '/customers/reviews' },
  description: 'Sample reviews written for this demo, showing how a review page could look. They are not from real customers.',
};

export default function Reviews() {
  const counts = [5, 4, 3, 2, 1].map((s) => [s, REVIEWS.filter((r) => r.stars === s).length] as const);
  const staffVoices = REVIEWS.filter((r) => /barista|shift lead/i.test(r.role)).length;

  return (
    <>
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
        <CustomersTabs current="reviews" />
        <header className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div className="space-y-4">
            <p className="eyebrow">Sample reviews</p>
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">What owners and staff might say</h1>
            <p className="rounded-2xl bg-honey-soft px-4 py-3 text-ui text-honey-ink"><strong>Written for this demo.</strong> These reviews and ratings are fictional and show how a review page could look. They are not from real customers.</p>
            <p className="max-w-xl text-lg text-muted">
              Short notes from the people who build the rota and the people who work it, including {staffVoices} from staff. For the long version, read the example stories.
            </p>
          </div>

          {/* Rating summary */}
          <div className="flex gap-6 rounded-3xl border border-line bg-surface p-6">
            <div className="shrink-0">
              <p className="font-display text-2xl font-extrabold">Sample mix</p>
              <p className="text-sm text-muted">{REVIEWS.length} example reviews,<br />not real ratings</p>
            </div>
            <ul className="flex-1 space-y-1.5 self-center text-sm" aria-label="Reviews by stars">
              {counts.map(([s, n]) => (
                <li key={s} className="grid grid-cols-[28px_1fr_24px] items-center gap-2 tabular-nums">
                  <span className="text-muted">{s}★</span>
                  <span className="h-2 overflow-hidden rounded-full bg-sunken">
                    <span className="block h-full rounded-full bg-honey" style={{ width: `${(n / REVIEWS.length) * 100}%` }} />
                  </span>
                  <span className="text-right text-muted">{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <ReviewWall reviews={REVIEWS} />
      </div>
      <CallToAction />
    </>
  );
}

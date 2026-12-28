import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "What's new: changelog and recent updates",
  description: 'Every Rotabee update, newest first: new features, improvements and fixes for the rota builder and the staff app.',
  alternates: { canonical: '/changelog' },
};

type Kind = 'New' | 'Improved' | 'Fixed';
const TONE: Record<Kind, string> = { New: 'bg-honey-soft text-honey-ink', Improved: 'bg-leaf-soft text-leaf-ink', Fixed: 'bg-sunken text-ink' };

const RELEASES: { date: string; title: string; summary: string; items: [Kind, string][] }[] = [
  { date: '2026-10-28', title: 'Open shifts by text', summary: 'Staff without the app can now take open shifts by replying to a text.',
    items: [['New', 'Reply YES to an open-shift text to take it'], ['Improved', 'Open shifts only go to people under their contracted hours first'], ['Fixed', 'Swap requests sometimes showed the old shift time on Android']] },
  { date: '2026-10-07', title: 'Labour cost by day', summary: 'See wages per day, not just per week, while you build.',
    items: [['New', 'Daily cost row under the rota'], ['New', 'Set a weekly wage budget and see how close you are'], ['Improved', 'Overtime warnings now show the extra cost']] },
  { date: '2026-09-16', title: 'Holiday allowance', summary: 'Rotabee now tracks how much holiday each person has left.',
    items: [['New', 'Holiday allowance per person, with carry-over'], ['Improved', 'Clash warnings when two people in the same role ask for the same day'], ['Fixed', 'Bank holidays now show on the week view']] },
  { date: '2026-08-25', title: 'Two sites, one screen', summary: 'Team plan owners can see both sites side by side.',
    items: [['New', 'Site switcher and a combined view'], ['Improved', 'A person booked at one site shows as busy at the other'], ['Fixed', 'Copying a week forward kept last week\'s notes']] },
  { date: '2026-08-04', title: 'Rest-break checks', summary: 'Warnings when a close and the next open are too close together.',
    items: [['New', 'Minimum rest between shifts, set per business'], ['New', 'Under-18 flag with stricter limits'], ['Improved', 'Faster loading for rotas with 40+ staff']] },
];

const date = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Changelog() {
  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6">
      <header className="space-y-4">
        <p className="eyebrow">Changelog</p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">What&apos;s new</h1>
        <p className="max-w-2xl text-lg text-muted">We ship small improvements every couple of weeks, mostly from things owners and staff ask for. Got an idea? <Link href="/contact" className="font-semibold text-ink underline underline-offset-2">Tell us</Link>.</p>
        <p className="max-w-2xl rounded-2xl bg-honey-soft px-4 py-3 text-ui text-honey-ink"><strong>Sample content.</strong> Rotabee is fictional, so these releases are examples.</p>
      </header>

      <ol className="relative space-y-10 border-l-2 border-line pl-6 sm:pl-8">
        {RELEASES.map((r, i) => (
          <li key={r.date} className="relative">
            <span aria-hidden="true" className={`absolute -left-[33px] top-1.5 size-4 rounded-full border-4 border-paper sm:-left-[41px] ${i === 0 ? 'bg-honey' : 'bg-line-strong'}`} />
            <time dateTime={r.date} className="text-sm font-semibold text-muted">{date(r.date)}{i === 0 && <span className="ml-2 rounded-full bg-honey px-2 py-0.5 text-xs font-bold text-on-honey">Latest</span>}</time>
            <h2 className="mt-1 font-display text-2xl font-extrabold">{r.title}</h2>
            <p className="mt-1 text-muted">{r.summary}</p>
            <ul className="mt-4 space-y-2 rounded-2xl border border-line bg-surface p-4">
              {r.items.map(([k, t]) => (
                <li key={t} className="flex items-start gap-3">
                  <span className={`mt-0.5 w-[76px] shrink-0 rounded-full px-2 py-0.5 text-center text-xs font-bold ${TONE[k]}`}>{k}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

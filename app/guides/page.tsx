import type { Metadata } from 'next';
import Link from 'next/link';
import CallToAction from '@/components/CallToAction';
import { GUIDES, readingMinutes } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Guides: fair rotas, sick-day cover and rest rules',
  description: 'Practical guides for café, bakery and shop owners: building a fair rota, covering sick days, and the rest-break rules that catch small rotas out.',
  alternates: { canonical: '/guides' },
};

const date = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Guides() {
  const [first, ...rest] = GUIDES;
  return (
    <>
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
        <header className="max-w-2xl space-y-4">
          <p className="eyebrow">Guides</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Run a calmer rota</h1>
          <p className="text-lg text-muted">Short, practical guides for café, bakery and shop owners. Useful whether or not you use Rotabee.</p>
          <p className="rounded-2xl bg-honey-soft px-4 py-3 text-ui text-honey-ink"><strong>Sample content.</strong> The authors are fictional. The advice is general, so check your local rules.</p>
        </header>

        {/* The newest guide gets the wide card */}
        <Link href={`/guides/${first.slug}`} className="group grid gap-6 rounded-[32px] bg-strong p-7 text-on-strong sm:p-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div className="space-y-4">
            <p className="eyebrow eyebrow-dark">{first.tag} · {readingMinutes(first)} min read</p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight group-hover:underline">{first.title}</h2>
            <p className="text-lg text-on-strong/80">{first.description}</p>
          </div>
          <ul className="space-y-2 rounded-2xl bg-on-strong/10 p-5">
            {first.takeaways.map((t) => <li key={t} className="flex gap-2"><span className="text-honey" aria-hidden="true">✓</span>{t}</li>)}
          </ul>
        </Link>

        <ul className="grid gap-5 md:grid-cols-2">
          {rest.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="group flex h-full flex-col gap-3 rounded-3xl border border-line bg-surface p-6 transition-shadow hover:shadow-card">
                <p className="eyebrow">{g.tag} · {readingMinutes(g)} min read</p>
                <h2 className="font-display text-2xl font-extrabold leading-tight group-hover:underline">{g.title}</h2>
                <p className="flex-1 text-muted">{g.description}</p>
                <p className="text-sm text-muted">{g.author} · <time dateTime={g.date}>{date(g.date)}</time></p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <CallToAction />
    </>
  );
}

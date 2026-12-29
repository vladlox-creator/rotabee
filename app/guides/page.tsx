import type { Metadata } from 'next';
import Link from 'next/link';
import { GUIDES, readingMinutes } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Guides: fair rotas, sick-day cover and rest rules',
  description: 'Three short guides for café, bakery and shop owners: building a fair rota, covering sick days, and the rest rules that catch small rotas out.',
  alternates: { canonical: '/guides' },
};

export default function Guides() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Three things worth reading</h1>
      <p className="mt-4 text-lg text-muted">They&apos;re short, and just as useful if you make your rota on paper.</p>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} className="group block py-7">
              <h2 className="font-display text-2xl font-extrabold leading-tight underline-offset-4 group-hover:underline">{g.title}</h2>
              <p className="mt-2 text-muted">{g.description}</p>
              <p className="mt-2 text-sm text-muted">{readingMinutes(g)} min read</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

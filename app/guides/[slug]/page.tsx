import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/content';
import { GUIDES, readingMinutes } from '@/lib/guides';

// All guides are prerendered, so waiting for params costs nothing; unknown slugs 404
export const instant = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return GUIDES.find((g) => g.slug === slug);
};

export async function generateMetadata({ params }: PageProps<'/guides/[slug]'>): Promise<Metadata> {
  const g = await find(params);
  return g ? { title: { absolute: g.title }, description: g.description, alternates: { canonical: `/guides/${g.slug}` }, openGraph: { type: 'article', publishedTime: g.date } } : {};
}

export default async function Guide({ params }: PageProps<'/guides/[slug]'>) {
  const g = await find(params);
  if (!g) notFound();
  const next = GUIDES[(GUIDES.indexOf(g) + 1) % GUIDES.length];
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, datePublished: g.date, publisher: { '@type': 'Organization', name: 'Rotabee' }, mainEntityOfPage: `${SITE.url}/guides/${g.slug}` }} />
      <article className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
        <Link href="/guides" className="inline-flex min-h-11 items-center text-sm font-semibold text-muted hover:text-ink">← All guides</Link>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{g.title}</h1>
        <p className="mt-4 text-sm text-muted">{readingMinutes(g)} min read · <time dateTime={g.date}>{new Date(g.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time> · General advice, so check your local rules</p>

        <ul className="mt-8 space-y-1.5 border-l-4 border-honey pl-5 font-semibold">
          {g.takeaways.map((t) => <li key={t}>{t}</li>)}
        </ul>

        {g.sections.map((s) => (
          <section key={s.heading} className="mt-10 space-y-3">
            <h2 className="font-display text-2xl font-extrabold">{s.heading}</h2>
            {s.body.map((b, j) => typeof b === 'string'
              ? <p key={j} className="text-[18px] leading-relaxed">{b}</p>
              : <ul key={j} className="list-disc space-y-1.5 pl-5 text-[18px] marker:text-honey">{b.map((li) => <li key={li}>{li}</li>)}</ul>)}
          </section>
        ))}

        <p className="mt-14 border-t border-line pt-6 text-muted">Next: <Link href={`/guides/${next.slug}`} className="font-semibold text-ink underline underline-offset-4 hover:text-honey-ink">{next.title}</Link></p>
      </article>
    </>
  );
}

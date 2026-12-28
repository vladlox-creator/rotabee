import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CallToAction from '@/components/CallToAction';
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
  const others = GUIDES.filter((x) => x.slug !== g.slug);
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, datePublished: g.date, author: { '@type': 'Person', name: g.author }, publisher: { '@type': 'Organization', name: 'Rotabee' }, mainEntityOfPage: `${SITE.url}/guides/${g.slug}` }} />
      <article className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_260px]">
        <header className="space-y-4 lg:col-span-2">
          <Link href="/guides" className="inline-flex min-h-11 items-center text-sm font-semibold text-muted hover:text-ink">← All guides</Link>
          <p className="eyebrow">{g.tag} · {readingMinutes(g)} min read</p>
          <h1 className="max-w-3xl font-display text-4xl sm:text-5xl font-extrabold tracking-tight">{g.title}</h1>
          <p className="max-w-2xl text-lg text-muted">{g.description}</p>
          <p className="text-sm text-muted">By {g.author} · <time dateTime={g.date}>{new Date(g.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time></p>
          <p className="max-w-2xl rounded-2xl bg-honey-soft px-4 py-3 text-ui text-honey-ink"><strong>Sample content.</strong> The author is fictional. The advice is general, so check your local rules.</p>
        </header>

        <div className="max-w-2xl space-y-10">
          <aside className="rounded-3xl border border-honey bg-honey-soft p-6">
            <p className="font-bold">In short</p>
            <ul className="mt-2 space-y-1.5">
              {g.takeaways.map((t) => <li key={t} className="flex gap-2"><span className="text-honey-ink" aria-hidden="true">✓</span>{t}</li>)}
            </ul>
          </aside>
          {g.sections.map((s, i) => (
            <section key={s.heading} id={`s${i + 1}`} className="scroll-mt-28 space-y-3">
              <h2 className="font-display text-2xl font-extrabold">{s.heading}</h2>
              {s.body.map((b, j) => typeof b === 'string'
                ? <p key={j} className="text-[18px] leading-relaxed">{b}</p>
                : <ul key={j} className="list-disc space-y-1.5 pl-5 text-[18px] marker:text-honey">{b.map((li) => <li key={li}>{li}</li>)}</ul>)}
            </section>
          ))}
        </div>

        <nav aria-label="In this guide" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
          <p className="mb-2 text-sm font-bold">In this guide</p>
          <ol className="space-y-0.5 text-ui">
            {g.sections.map((s, i) => <li key={s.heading}><a href={`#s${i + 1}`} className="flex min-h-10 items-center rounded-lg px-2 text-muted hover:bg-surface hover:text-ink">{s.heading}</a></li>)}
          </ol>
        </nav>
      </article>

      <section className="mx-auto max-w-5xl space-y-4 px-4 pb-16 sm:px-6">
        <h2 className="font-display text-2xl font-extrabold">More guides</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/guides/${o.slug}`} className="flex h-full flex-col gap-2 rounded-3xl border border-line bg-surface p-5 hover:shadow-card">
                <span className="eyebrow">{o.tag}</span>
                <span className="font-display text-xl font-extrabold">{o.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CallToAction />
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CallToAction from '@/components/CallToAction';
import { STORIES } from '@/lib/content';

// All stories are prerendered, so waiting for params costs nothing; unknown slugs 404
export const instant = false;
export const generateStaticParams = () => STORIES.map((s) => ({ slug: s.slug }));

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return STORIES.find((s) => s.slug === slug);
};

export async function generateMetadata({ params }: PageProps<'/customers/[slug]'>): Promise<Metadata> {
  const s = await find(params);
  return s ? { title: `${s.business}: example rota story`, description: `Illustrative example. ${s.problem[0]}`, alternates: { canonical: `/customers/${s.slug}` } } : {};
}

export default async function Story({ params }: PageProps<'/customers/[slug]'>) {
  const s = await find(params);
  if (!s) notFound();
  return (
    <>
      <article className="mx-auto max-w-3xl space-y-12 px-4 py-16 sm:px-6">
        <header className="space-y-4">
          <Link href="/customers" className="inline-flex min-h-11 items-center text-sm font-semibold text-muted hover:text-ink">← All example stories</Link>
          <p className="eyebrow">{s.kind} · {s.place} · {s.staff} staff</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">{s.headline}</h1>
          <p className="text-lg text-muted">{s.business}</p>
          <p className="rounded-2xl bg-honey-soft px-4 py-3 text-ui text-honey-ink"><strong>Illustrative example.</strong> {s.business}, its people and numbers are fictional.</p>
        </header>

        <dl className="grid gap-3 sm:grid-cols-3">
          {s.numbers.map((n) => (
            <div key={n.label} className="rounded-2xl border border-line bg-surface p-4">
              <dt className="text-sm text-muted">{n.label}</dt>
              <dd className="mt-2 font-display font-extrabold tabular-nums">
                <s className="text-muted">{n.before}</s>
                <span className="block text-2xl text-leaf-ink">{n.after}</span>
              </dd>
            </div>
          ))}
        </dl>

        <Section title="The problem" paragraphs={s.problem} />
        <Section title="How they set it up" paragraphs={s.setup} />

        <figure className="rounded-3xl bg-strong p-8 text-on-strong">
          <blockquote className="font-display text-2xl font-semibold leading-snug">&ldquo;{s.quote.text}&rdquo;</blockquote>
          <figcaption className="mt-4 text-on-strong/70">{s.quote.who}</figcaption>
        </figure>
      </article>
      <CallToAction />
    </>
  );
}

function Section({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-2xl font-extrabold">{title}</h2>
      {paragraphs.map((p) => <p key={p} className="text-lg text-muted">{p}</p>)}
    </section>
  );
}

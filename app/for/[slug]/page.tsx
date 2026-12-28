import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CallToAction from '@/components/CallToAction';
import { SEGMENTS } from '@/lib/content';

// All segments are prerendered, so waiting for params costs nothing; unknown slugs 404
export const instant = false;
export const generateStaticParams = () => SEGMENTS.map((s) => ({ slug: s.slug }));

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return SEGMENTS.find((s) => s.slug === slug);
};

export async function generateMetadata({ params }: PageProps<'/for/[slug]'>): Promise<Metadata> {
  const s = await find(params);
  return s ? { title: s.title, description: s.description, alternates: { canonical: `/for/${s.slug}` } } : {};
}

export default async function Segment({ params }: PageProps<'/for/[slug]'>) {
  const s = await find(params);
  if (!s) notFound();
  return (
    <>
      <div className="mx-auto max-w-5xl space-y-14 px-4 py-14 sm:px-6">
        <header className="max-w-3xl space-y-4">
          <p className="eyebrow">Rotabee for {s.name.toLowerCase()}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">{s.headline}</h1>
          <p className="text-lg text-muted">{s.intro}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/try" className="btn btn-primary">Try it free, no sign-up</Link>
            <Link href="/start" className="btn btn-secondary">Find the right plan</Link>
          </div>
        </header>

        <section className="space-y-5">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Where the rota goes wrong</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {s.fixes.map(([problem, fix]) => (
              <li key={problem} className="flex flex-col gap-3 rounded-3xl border border-line bg-surface p-6">
                <p className="flex-1 font-semibold">{problem}</p>
                <p className="flex gap-2 border-t border-line pt-3 text-ui text-muted"><span className="text-leaf-ink" aria-hidden="true">✓</span>{fix}</p>
              </li>
            ))}
          </ul>
        </section>

        <p className="rounded-3xl bg-sunken p-6 text-lg">
          {s.planNote} <Link href="/pricing" className="font-semibold underline underline-offset-2">See pricing</Link>, or <Link href={`/customers/${s.story}`} className="font-semibold underline underline-offset-2">read an illustrative example</Link>.
        </p>
      </div>
      <CallToAction />
    </>
  );
}

import Link from 'next/link';

// One centred message with a next step: used for checkout results and the 404 page
export default function Notice({ tone, title, children, links }: {
  tone: 'good' | 'neutral' | 'warn';
  title: string;
  children: React.ReactNode;
  links: [string, string][];
}) {
  const mark = { good: ['✓', 'bg-leaf-soft text-leaf-ink'], neutral: ['←', 'bg-sunken text-ink'], warn: ['!', 'bg-honey-soft text-honey-ink'] }[tone];
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-5 px-4 py-24 sm:px-6">
      <span className={`grid size-12 place-items-center rounded-2xl text-xl font-bold ${mark[1]}`} aria-hidden="true">{mark[0]}</span>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">{title}</h1>
      <div className="space-y-3 text-lg text-muted">{children}</div>
      <div className="flex flex-wrap gap-3">
        {links.map(([href, label], i) => (
          <Link key={href} href={href} className={`btn ${i === 0 ? 'btn-primary' : 'btn-secondary'}`}>{label}</Link>
        ))}
      </div>
    </div>
  );
}

import Link from 'next/link';

// Customers has two views: long stories and the short-review wall
export default function CustomersTabs({ current }: { current: 'stories' | 'reviews' }) {
  const tabs = [['stories', '/customers', 'Example stories'], ['reviews', '/customers/reviews', 'Sample reviews']] as const;
  return (
    <nav aria-label="Customers" className="inline-flex gap-1 rounded-full border border-line bg-surface p-1">
      {tabs.map(([id, href, label]) => (
        <Link
          key={id}
          href={href}
          aria-current={current === id ? 'page' : undefined}
          className={`inline-flex min-h-11 items-center rounded-full px-5 text-ui font-semibold transition-colors ${current === id ? 'bg-ink text-paper' : 'text-muted hover:text-ink'}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

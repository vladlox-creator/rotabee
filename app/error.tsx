'use client';

import Link from 'next/link';

// Something broke while rendering: keep the site's look and offer a way out
export default function Error({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-5 px-4 py-24 sm:px-6">
      <span className="grid size-12 place-items-center rounded-2xl bg-honey-soft text-xl font-bold text-honey-ink" aria-hidden="true">!</span>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Something went wrong on this page.</h1>
      <p className="text-lg text-muted">Try again, or head back to the home page.</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => retry()} className="btn btn-primary">Try again</button>
        <Link href="/" className="btn btn-secondary">Go to home</Link>
      </div>
    </div>
  );
}

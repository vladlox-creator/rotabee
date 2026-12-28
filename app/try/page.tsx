import type { Metadata } from 'next';
import RotaBuilderLoader from '@/components/RotaBuilderLoader';

export const metadata: Metadata = {
  title: 'Try it: build a week\'s rota in your browser',
  alternates: { canonical: '/try' },
  description: 'A working rota builder with no sign-up. Add shifts, catch gaps and overtime, paste your spreadsheet, publish to a phone preview and download a CSV.',
};

export default function Try() {
  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
      <header className="max-w-3xl space-y-2 print:hidden">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">Build a real week, right here</h1>
        <p className="text-muted">Fix the problems in this example week, or paste your own spreadsheet, then publish it to see what your staff would see. <strong className="text-ink">No sign-up:</strong> Rotabee is fictional, and your rota stays in this browser.</p>
      </header>
      <RotaBuilderLoader />
    </div>
  );
}

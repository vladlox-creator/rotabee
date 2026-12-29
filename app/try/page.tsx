import type { Metadata } from 'next';
import RotaBuilderLoader from '@/components/RotaBuilderLoader';

export const metadata: Metadata = {
  title: 'Try the rota: build a week in your browser',
  alternates: { canonical: '/try' },
  description: 'A working rota builder with no sign-up. Add shifts, catch gaps and overtime, paste your spreadsheet, publish to a phone preview and download a CSV.',
};

export default function Try() {
  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
      <header className="max-w-3xl space-y-2 print:hidden">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">Make a week&apos;s rota</h1>
        <p className="text-muted">This café has a few problems for you to fix. Or paste your own rota over it. It&apos;s saved in this browser and nowhere else.</p>
      </header>
      <RotaBuilderLoader />
    </div>
  );
}

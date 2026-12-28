import type { Metadata } from 'next';
import StartForm from './StartForm';

export const metadata: Metadata = {
  title: 'Start free: 14 days, no card',
  alternates: { canonical: '/start' },
  description: 'Tell us your business and team size, get the right plan, and start building your first rota. Free for 14 days, with no card.',
};

export default function Start() {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <header className="space-y-4">
        <p className="eyebrow">Start free</p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">Your first rota, in about ten minutes</h1>
        <ul className="space-y-2">
          {['14 days free, no card', 'Cancel by doing nothing', 'Staff use the app for free'].map((t) => (
            <li key={t} className="flex gap-2"><span className="text-leaf-ink" aria-hidden="true">✓</span>{t}</li>
          ))}
        </ul>
        <p className="rounded-2xl bg-honey-soft px-4 py-3 text-ui text-honey-ink"><strong>Demo.</strong> Rotabee is fictional, so no account is created and nothing is charged. You&apos;ll go straight to the working rota builder.</p>
      </header>
      <StartForm />
    </div>
  );
}

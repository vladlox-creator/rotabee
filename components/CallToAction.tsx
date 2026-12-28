import Link from 'next/link';

export default function CallToAction() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <div className="reveal sheet-grid grid gap-8 rounded-[36px] border border-line bg-surface px-6 py-8 shadow-card sm:px-12 sm:py-12 md:grid-cols-[1.4fr_auto] md:items-center">
        <div className="max-w-2xl space-y-3">
          <p className="eyebrow">Try it free</p>
          <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Get your own rota into Rotabee</h2>
          <p className="text-lg text-muted">Paste last week&apos;s spreadsheet and fix what&apos;s changed. It works straight away, with no sign-up.</p>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <Link href="/try" className="btn btn-primary min-h-14 px-8 text-lg">Try it free</Link>
          <Link href="/start" className="inline-flex min-h-11 items-center text-ui font-semibold text-muted underline-offset-4 hover:text-ink hover:underline">or find the right plan</Link>
        </div>
      </div>
    </section>
  );
}

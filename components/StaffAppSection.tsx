import TeamPreview from './TeamPreview';

// The employee and manager side of the app
export default function StaffAppSection() {
  return (
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1fr_auto] lg:gap-20">
          <div className="max-w-xl space-y-5">
            <p className="eyebrow">For your team</p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight">Your team knows exactly when they&apos;re working</h2>
            <p className="text-lg text-muted">Staff see their week, swap shifts and pick up extra hours in a couple of taps. It&apos;s free for every staff member, on iPhone and Android, and works by text message for anyone without a smartphone. Switch the preview between employee and manager to see both sides.</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[['Their shifts', 'The whole week at a glance, with notes'], ['Swaps', 'Offer a shift, a colleague takes it'], ['Open shifts', 'Extra hours, first come first served'], ['Holidays', 'Request time off and see what\'s left']].map(([t, d]) => (
                <li key={t} className="rounded-2xl bg-paper p-4"><p className="font-bold">{t}</p><p className="text-ui text-muted">{d}</p></li>
              ))}
            </ul>
          </div>

          <TeamPreview />
        </div>
      </section>
  );
}

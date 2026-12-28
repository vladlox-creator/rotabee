import type { Metadata } from 'next';
import CallToAction from '@/components/CallToAction';
import StaffAppSection from '@/components/StaffAppSection';

export const metadata: Metadata = {
  title: 'Features: shift swaps, open shifts and labour cost',
  alternates: { canonical: '/features' },
  description: 'Rota templates, shift swaps, open shifts, holiday requests, labour cost and multi-site rotas: everything Rotabee does.',
};

const chip = 'rounded-lg border-2 px-2.5 py-1.5 font-mono text-xs tabular-nums';
const honey = `${chip} border-honey bg-honey-soft`;
const leaf = `${chip} border-leaf bg-leaf-soft`;

const FEATURES: { id: string; eyebrow: string; title: string; text: string; points: string[]; mock: React.ReactNode; plan?: string }[] = [
  {
    id: 'builder', eyebrow: 'Rota builder', title: 'Start from last week, not a blank page',
    text: 'Your usual week becomes a template. Copy it forward, move the shifts that change, and publish to everyone\'s phone at once.',
    points: ['Drag shifts between people and days', 'Colour by role: kitchen, floor, bar', 'Publish with one tap, and staff get a notification'],
    mock: (
      <div className="grid grid-cols-[40px_1fr_1fr] gap-1.5">
        <span /><span className="text-xs font-bold">Ana</span><span className="text-xs font-bold">Sam</span>
        {[['Mon', 0], ['Tue', 0], ['Wed', 1], ['Thu', 0]].map(([d, w]) => (
          <div key={d} className="contents">
            <span className="self-center font-mono text-xs text-muted">{d}</span>
            {w === 0 ? <><span className={honey}>07–15</span><span /></> : <><span /><span className={leaf}>11–19</span></>}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'swaps', eyebrow: 'Shift swaps', title: 'Staff sort swaps out themselves',
    text: 'Someone can\'t make Friday? They offer the shift, a colleague takes it, and you approve with one tap. No group chat archaeology.',
    points: ['Only people with the right role can take a shift', 'You approve every swap, or switch on auto-approve', 'Everyone sees the updated rota instantly'],
    mock: (
      <div className="space-y-2">
        <div className="rounded-xl border border-line bg-surface p-3 text-sm shadow-card">
          <p className="font-semibold">Sam wants to swap</p>
          <p className="text-muted">Fri 11:00–19:00 → Ana</p>
          <div className="mt-2 flex gap-2 text-xs font-bold"><span className="rounded-full bg-ink px-3 py-1 text-paper">Approve</span><span className="rounded-full border border-line px-3 py-1">Decline</span></div>
        </div>
        <p className="rounded-xl bg-leaf-soft px-3 py-2 text-xs font-semibold text-leaf-ink">✓ Ana accepted · 2 min ago</p>
      </div>
    ),
  },
  {
    id: 'open', eyebrow: 'Open shifts', title: 'Fill a sick day in minutes',
    text: 'Post an open shift and everyone who\'s free and qualified gets a nudge. The first to tap takes it, and you\'re told straight away.',
    points: ['Only free, qualified staff are notified', 'Shows who\'s near their contract hours', 'Works by text for staff without the app'],
    mock: (
      <div className="space-y-2 text-sm">
        <div className="rounded-xl border-2 border-dashed border-coral/60 p-3">
          <p className="font-mono text-xs text-coral">OPEN · Sat 08:00–16:00</p>
          <p className="font-semibold">Barista needed</p>
        </div>
        <p className="text-xs text-muted">Sent to 4 people · seen by 3</p>
        <p className="rounded-xl bg-leaf-soft px-3 py-2 text-xs font-semibold text-leaf-ink">✓ Taken by Chloe in 11 minutes</p>
      </div>
    ),
  },
  {
    id: 'holidays', eyebrow: 'Holidays and availability', title: 'Know who\'s off before you plan',
    text: 'Staff request holidays and set the days they can\'t work. You see clashes before you approve, not when the shift is empty.',
    points: ['Warns when a request leaves a day uncovered', 'Remembers each person\'s usual availability', 'Holiday allowance tracked automatically'],
    mock: (
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className="font-bold text-muted">{d}</span>)}
        {Array.from({ length: 14 }, (_, i) => {
          const off = i >= 3 && i <= 5;
          const clash = i === 12;
          return <span key={i} className={`grid aspect-square place-items-center rounded-md ${off ? 'bg-honey-soft font-bold text-honey-ink' : clash ? 'border-2 border-coral bg-surface font-bold text-coral' : 'bg-surface'}`}>{i + 1}</span>;
        })}
      </div>
    ),
  },
  {
    id: 'cost', eyebrow: 'Labour cost', title: 'See the wage bill while you build',
    text: 'Hours and pay add up as you drag shifts around. Overtime, contract limits and rest breaks are flagged before you publish.',
    points: ['Cost per day, per week and per site', 'Warnings for overtime and short rest breaks', 'Compare against your sales target'],
    mock: (
      <div className="space-y-2 font-mono text-xs tabular-nums">
        {[['Ana', 30, false], ['Sam', 22, false], ['Joe', 36, true]].map(([n, v, over]) => (
          <div key={n as string} className="grid grid-cols-[32px_1fr_32px] items-center gap-2">
            <span>{n}</span>
            <span className="h-2.5 overflow-hidden rounded-full bg-surface"><span className={`block h-full rounded-full ${over ? 'bg-coral' : 'bg-leaf'}`} style={{ width: `${((v as number) / 40) * 100}%` }} /></span>
            <span className={over ? 'text-coral' : ''}>{v}h</span>
          </div>
        ))}
        <p className="flex justify-between border-t border-line pt-2 font-sans text-sm"><span className="text-muted">This week</span><strong>£1,189</strong></p>
      </div>
    ),
  },
  {
    id: 'sites', plan: 'Team and Group plans', eyebrow: 'More than one site', title: 'Two shops, one rota',
    text: 'Share staff between sites without double-booking them. Area managers see every site\'s week on one screen.',
    points: ['A person booked at one site shows as busy at the others', 'Each site keeps its own opening hours and roles', 'Area manager view on the Group plan'],
    mock: (
      <div className="grid grid-cols-2 gap-2 text-xs">
        {[['Market St', [honey, leaf]], ['Station Rd', [leaf, honey]]].map(([site, tones]) => (
          <div key={site as string} className="space-y-1.5 rounded-xl bg-surface p-2">
            <p className="font-bold">{site as string}</p>
            {(tones as string[]).map((t, i) => <span key={i} className={`block ${t}`}>{i ? 'Sam 12–18' : 'Ana 06–12'}</span>)}
          </div>
        ))}
      </div>
    ),
  },
];

const EXTRAS: [string, string][] = [
  ['Payroll export', 'Team and Group plans. Hours per person as CSV, ready for Xero, Sage or QuickBooks payroll.'],
  ['Text messages', 'Staff without smartphones get their shifts and changes by SMS.'],
  ['Notes on shifts', '"Delivery at 10" or "Training Jo": notes stay with the shift.'],
  ['Change history', 'See who changed what on the rota, and when.'],
  ['Staff app', 'iPhone and Android, free for every staff member.'],
  ['Export anytime', 'Download your rotas whenever you like, even after you leave.'],
];

export default function Features() {
  return (
    <>
      <div className="mx-auto max-w-6xl space-y-20 px-4 py-14 sm:px-6">
        <header className="max-w-3xl space-y-4">
          <p className="eyebrow">Features</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Everything the rota needs. Nothing it doesn&apos;t.</h1>
          <p className="text-lg text-muted">Rotabee does one job well: getting the right people on the right shifts, with less back-and-forth. Here&apos;s how.</p>
          <nav aria-label="Features on this page" className="flex flex-wrap gap-2 pt-2">
            {FEATURES.map((f) => <a key={f.id} href={`#${f.id}`} className="rounded-full border border-line bg-surface px-4 py-2 text-ui font-semibold hover:border-muted">{f.eyebrow}</a>)}
          </nav>
        </header>

        {FEATURES.map((f, i) => (
          <section key={f.id} id={f.id} className="reveal grid scroll-mt-28 items-center gap-8 md:grid-cols-2 md:gap-14">
            <div className={`space-y-4 ${i % 2 ? 'md:order-2' : ''}`}>
              <p className="eyebrow">{f.eyebrow}</p>
              {f.plan && <p className="inline-block rounded-full bg-sunken px-3 py-1 text-sm font-semibold">{f.plan}</p>}
              <h2 className="font-display text-4xl font-extrabold tracking-tight">{f.title}</h2>
              <p className="text-lg text-muted">{f.text}</p>
              <ul className="space-y-2">
                {f.points.map((p) => <li key={p} className="flex gap-2"><span className="text-leaf-ink" aria-hidden="true">✓</span>{p}</li>)}
              </ul>
            </div>
            <div className="rounded-[32px] border border-line bg-sunken p-6 sm:p-10">
              <div className="mx-auto max-w-sm rounded-2xl border border-line bg-paper p-4 shadow-card">{f.mock}</div>
            </div>
          </section>
        ))}

        <section className="space-y-6">
          <h2 className="font-display text-4xl font-extrabold tracking-tight">And the small things</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXTRAS.map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-line bg-surface p-5">
                <p className="font-bold">{t}</p>
                <p className="mt-1 text-ui text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <StaffAppSection />
      <CallToAction />
    </>
  );
}

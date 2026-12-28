import Link from 'next/link';
import MiniRota from '@/components/MiniRota';
import CallToAction from '@/components/CallToAction';
import Faq from '@/components/Faq';
import SwapDemo from '@/components/SwapDemo';
import { FAQ, PLANS } from '@/lib/content';
import { money } from '@/lib/money';

const STEPS: [string, string, string][] = [
  ['Paste your rota', 'Copy last week from your spreadsheet, or snap a photo of the paper one. Rotabee turns it into a template.', 'About 10 min, once'],
  ['Invite your team', 'Staff get a text with a link to the free app. No passwords to set up, no training day.', 'About 5 min, once'],
  ['Publish every week', 'Copy the template forward, move what changes, publish. Swaps and sick days are handled in the app.', 'About 10 min a week'],
];

const AUDIENCES: [string, string, string, string][] = [
  ['Cafés', 'Open shifts go to everyone free, at once', 'bg-honey-soft', 'cafes'],
  ['Bakeries', 'One rota across sites, so nobody is booked twice', 'bg-leaf-soft', 'bakeries'],
  ['Shops', 'Holiday clashes flagged before you approve', 'bg-sunken', 'shops'],
];

export default function Home() {
  return (
    <>
      <section className="sheet-grid border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:py-12 md:py-16">
          <div className="space-y-7">
            <p className="eyebrow rise">Staff rotas for cafés and small shops</p>
            <h1 className="rise rise-1 font-display text-[clamp(2.75rem,6vw,4.25rem)] font-extrabold leading-[1.02] tracking-tight">
              The week&apos;s rota, done in <span className="mark">ten minutes</span>.
            </h1>
            <p className="rise rise-2 max-w-xl text-lg leading-relaxed text-muted">
              Move shifts into place, let staff swap from their phones, and see the labour cost before you publish.
            </p>
            <div className="rise rise-3 flex flex-wrap items-center gap-3">
              <Link href="/try" className="btn btn-primary min-h-13 px-7 text-[17px]">Try the builder, no sign-up</Link>
              <Link href="/start" className="btn btn-secondary">Find the right plan</Link>
            </div>
            <ul className="rise rise-3 flex flex-wrap gap-x-5 gap-y-2 text-ui font-medium" aria-label="Plan details">
              {['14-day trial, no card', 'From £9 a month', 'No contract', 'Staff use it free'].map((t) => (
                <li key={t} className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-leaf-soft text-xs text-leaf-ink" aria-hidden="true">✓</span>{t}</li>
              ))}
            </ul>
            <p className="rise rise-3 hidden text-sm text-muted lg:block">Have a go: select a shift on the right and hand it to someone else.</p>
          </div>
          <div className="rise rise-2"><MiniRota /></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-6 md:space-y-8 px-4 py-12 md:py-16 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <p className="eyebrow">What it does</p>
          <h2 className="font-display text-4xl font-extrabold tracking-tight">Less time on the rota. Fewer texts about it.</h2>
        </div>
        {/* Subgrid rows: pictures, titles and text line up across the three cards */}
        <div className="grid gap-x-5 gap-y-3 md:grid-cols-3 md:gap-y-8 md:grid-rows-[auto_auto_1fr]">
          <Feature wide title="Build the week from a template" text="Last week's pattern is the starting point. Move only what changes, then publish to everyone's phone.">
            <div className="space-y-1.5 font-mono text-xs">
              {['Mon 07–15', 'Tue 07–15', 'Wed 11–19'].map((t, i) => (
                <div key={t} className={`rounded-lg border-2 px-2.5 py-1.5 ${i === 2 ? 'border-leaf bg-leaf-soft' : 'border-honey bg-honey-soft'}`}>{t}</div>
              ))}
            </div>
          </Feature>
          <Feature title="Staff swap shifts themselves" text="Sam asks, Ana accepts, you approve with one tap. The rota updates and nobody needs the group chat.">
            <SwapDemo />
          </Feature>
          <Feature wide title="See the cost before you publish" text="Hours and wages add up as you build. Overtime and gaps are flagged before they cost you.">
            <div className="space-y-2 font-mono text-xs tabular-nums">
              <Bar label="Ana" value={30} />
              <Bar label="Sam" value={22} />
              <Bar label="Joe" value={36} over />
            </div>
          </Feature>
        </div>
      </section>

      {/* The three steps really happen in this order, so they're numbered and joined */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl space-y-6 md:space-y-8 px-4 py-12 md:py-16 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">How it works</p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight">From spreadsheet to phones in an evening</h2>
          </div>
          <ol className="grid gap-3 md:grid-cols-3 md:gap-5">
            {STEPS.map(([t, d, time], i) => (
              <li key={t} className="reveal flex gap-4 rounded-2xl border border-line bg-paper p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-honey font-display text-lg font-extrabold text-on-honey">{i + 1}</span>
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-extrabold leading-snug">{t}</h3>
                  <p className="text-ui text-muted">{d}</p>
                  <p className="font-mono text-xs tabular-nums text-muted">{time}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-6 md:space-y-8 px-4 py-12 md:py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Built for</p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight">Small teams with long opening hours</h2>
          </div>
          <Link href="/features" className="inline-flex min-h-11 items-center gap-1 font-semibold underline-offset-4 hover:text-honey-ink hover:underline">All features <span aria-hidden="true">→</span></Link>
        </div>
        <ul className="grid gap-3 md:grid-cols-3 md:gap-5">
          {AUDIENCES.map(([t, benefit, bg, slug]) => (
            <li key={t} className="reveal">
              <Link href={`/for/${slug}`} className={`group block h-full rounded-2xl border border-transparent p-5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong ${bg}`}>
                <span className="flex items-center justify-between gap-2 font-display text-xl font-extrabold">{t} <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span></span>
                <span className="mt-1 block text-ui text-muted">{benefit}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-12 md:py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-extrabold tracking-tight">Simple pricing, no per-person fees</h2>
          <Link href="/pricing" className="inline-flex min-h-11 items-center gap-1 font-semibold underline-offset-4 hover:text-honey-ink hover:underline">Compare plans <span aria-hidden="true">→</span></Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {PLANS.map((p) => (
            <li key={p.id} className="reveal grid grid-cols-[1fr_auto] items-center gap-x-3 rounded-2xl border border-line bg-surface p-4 sm:block sm:p-5">
              <p className="font-display text-xl font-extrabold">{p.name}</p>
              <p className="font-display text-2xl font-extrabold tabular-nums sm:mt-1 sm:text-3xl">{p.price === null ? 'Custom' : <>{money(p.price)}<span className="font-sans text-sm font-medium text-muted">/mo</span></>}</p>
              <p className="col-span-2 mt-1 text-sm text-muted sm:mt-2">{p.sites} · {p.staff}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="faq" className="scroll-mt-28 border-t border-line bg-surface">
        <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 md:py-16 sm:px-6">
          <div className="space-y-3 text-center">
            <h2 className="font-display text-4xl font-extrabold tracking-tight">Questions owners ask</h2>
            <p className="text-muted">Something else? <Link href="/contact" className="font-semibold text-ink underline underline-offset-2">Ask us</Link>.</p>
          </div>
          <Faq items={FAQ} schema />
        </div>
      </section>

      <CallToAction />
    </>
  );
}

function Feature({ title, text, wide, children }: { title: string; text: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <article className="reveal grid gap-3 rounded-2xl border border-line bg-surface p-5 md:row-span-3 md:grid-rows-subgrid md:gap-4 md:rounded-3xl md:p-6">
      <div className={`${wide ? 'hidden md:grid' : 'grid'} content-center rounded-2xl bg-sunken p-4 md:min-h-36`}>{children}</div>
      <h3 className="font-display text-xl font-extrabold">{title}</h3>
      <p className="text-muted">{text}</p>
    </article>
  );
}

function Bar({ label, value, over }: { label: string; value: number; over?: boolean }) {
  return (
    <div className="grid grid-cols-[32px_1fr_36px] items-center gap-2">
      <span>{label}</span>
      <span className="h-2.5 overflow-hidden rounded-full bg-surface">
        <span className={`bar-grow block h-full rounded-full ${over ? 'bg-coral' : 'bg-leaf'}`} style={{ width: `${(value / 40) * 100}%` }} />
      </span>
      <span className={over ? 'text-coral' : ''}>{value}h</span>
    </div>
  );
}

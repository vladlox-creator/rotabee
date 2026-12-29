import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Faq from '@/components/Faq';
import MiniRota from '@/components/MiniRota';
import { FAQ, PLANS } from '@/lib/content';
import { money } from '@/lib/money';
import builderDark from './shots/builder-dark.webp';
import builderLight from './shots/builder-light.webp';
import phoneDark from './shots/phone-dark.webp';
import phoneLight from './shots/phone-light.webp';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const link = 'font-semibold text-ink underline underline-offset-4 hover:text-honey-ink';

export default function Home() {
  return (
    <>
      <section className="sheet-grid overflow-hidden border-b border-line pt-12 sm:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="max-w-4xl font-display text-[clamp(2.6rem,6.5vw,4.75rem)] font-extrabold leading-[1.02] tracking-tight">
            A staff rota that <span className="mark">tells you what&apos;s wrong</span> with it.
          </h1>
          <div className="mt-6 flex flex-col gap-6 pb-10 md:flex-row md:items-end md:justify-between sm:pb-12">
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              Rotabee is for cafés and small shops. Put your people on shifts and it adds up the wages, spots the gaps, and says when someone closes at eight and opens at six.
            </p>
            <div className="shrink-0">
              <Link href="/try" className="btn btn-primary min-h-14 px-8 text-lg">Try the rota</Link>
              <p className="mt-2 text-sm text-muted">Opens straight away. No account.</p>
            </div>
          </div>
          {/* The real builder, not a drawing of it. Phones get the small rota below instead, which fits. */}
          <Link href="/try" className="-mb-px hidden rounded-t-[28px] border border-b-0 border-line bg-paper p-4 pb-0 shadow-card sm:block lg:p-6 lg:pb-0">
            <Shot light={builderLight} dark={builderDark} alt="The Rotabee builder: a week of shifts for five people, the cost of each day, and one person's phone beside it" sizes="(min-width: 1200px) 1100px, 94vw" />
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 md:py-24 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <div className="space-y-4">
          <h2 className="font-display text-4xl font-extrabold tracking-tight">Sam can&apos;t do Wednesday. Can Ana?</h2>
          <p className="text-lg text-muted">Tap Sam&apos;s Wednesday shift and give it to Ana. She can, but it puts her over her 32 hours and the week costs £12 more. You find that out now, not on payday.</p>
        </div>
        <MiniRota />
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 md:py-24 lg:grid-cols-[1fr_300px] lg:gap-20">
          <div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight">An ordinary week with it</h2>
            <ol className="mt-10 space-y-10 border-l-2 border-honey pl-6 sm:pl-8">
              <Moment when="Thursday, after lunch" title="You copy last week">
                <p>Most weeks look like the one before, so you start there and change the two or three shifts that are different. The first time, you can paste your spreadsheet in.</p>
              </Moment>
              <Moment when="Two minutes later" title="It reads the week back to you">
                <ul className="space-y-2">
                  {[['Overtime', 'Sam is on 32h, over a 30h contract'], ['Short rest', 'Joe has 10h rest between Fri 13:00–20:00 and Sat 06:00–13:00'], ['Gap', 'Wed 16:00–20:00 has nobody on']].map(([kind, text]) => (
                    <li key={kind} className="flex flex-wrap items-baseline gap-x-2 text-ink"><span className="rounded-full bg-sunken px-2 py-0.5 text-xs font-bold">{kind}</span>{text}</li>
                  ))}
                </ul>
              </Moment>
              <Moment when="Before you go home" title="You publish">
                <p>Everyone sees their own shifts. Until you press Publish they still see the last version, so you can move things around without worrying anybody.</p>
              </Moment>
              <Moment when="Saturday, 6am" title="Joe is ill">
                <p>You make his shift an open one. Whoever is free taps <strong className="text-ink">Take this shift</strong>, and it&apos;s theirs on everybody&apos;s rota.</p>
              </Moment>
            </ol>
          </div>
          <figure className="mx-auto w-full max-w-[280px] self-center">
            <Shot light={phoneLight} dark={phoneDark} alt="Ana's phone: her five shifts, and an open Sunday shift with a button to take it" sizes="280px" />
            <figcaption className="mt-3 text-center text-sm text-muted">What Ana sees</figcaption>
          </figure>
        </div>
      </section>

      <section id="spreadsheet" className="mx-auto max-w-3xl scroll-mt-28 space-y-5 px-4 py-14 text-lg sm:px-6 md:py-24">
        <h2 className="font-display text-4xl font-extrabold tracking-tight">If your spreadsheet works, keep it</h2>
        <p className="text-muted">Three people on the same hours every week don&apos;t need an app. A spreadsheet is free, and you already know how to use it.</p>
        <p className="text-muted">Rotabee starts to earn its place when people swap and call in sick, when you only learn about overtime from the payroll, or when the staff keep asking what time they start tomorrow.</p>
      </section>

      <section className="bg-honey-soft">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between md:py-14">
          <p className="max-w-3xl font-display text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl">
            {money(PLANS[0].price)} a month for one place, {money(PLANS[1].price)} for up to three. Your staff don&apos;t pay anything.
          </p>
          <Link href="/pricing" className={`inline-flex min-h-11 shrink-0 items-center ${link}`}>What you get for that</Link>
        </div>
      </section>

      <section id="faq" className="mx-auto grid max-w-6xl scroll-mt-28 gap-6 px-4 py-14 sm:px-6 md:py-24 lg:grid-cols-[0.6fr_1fr] lg:gap-20">
        <div className="space-y-3">
          <h2 className="font-display text-4xl font-extrabold tracking-tight">Before you ask</h2>
          <p className="text-muted">Something else? <Link href="/contact" className={link}>Write to us</Link>.</p>
        </div>
        <Faq items={FAQ} schema />
      </section>
    </>
  );
}

// One picture per theme. The hidden one is never downloaded, because it's lazy.
function Shot({ light, dark, alt, sizes }: { light: typeof builderLight; dark: typeof builderLight; alt: string; sizes: string }) {
  return (
    <>
      <Image src={light} alt={alt} sizes={sizes} className="if-light h-auto w-full" />
      <Image src={dark} alt={alt} sizes={sizes} className="if-dark h-auto w-full" />
    </>
  );
}

function Moment({ when, title, children }: { when: string; title: string; children: React.ReactNode }) {
  return (
    <li className="relative">
      <span aria-hidden="true" className="absolute -left-[33px] top-1.5 size-4 rounded-full border-4 border-surface bg-honey sm:-left-[41px]" />
      <p className="text-sm font-semibold text-honey-ink">{when}</p>
      <h3 className="font-display text-2xl font-extrabold tracking-tight">{title}</h3>
      <div className="mt-2 max-w-xl text-muted">{children}</div>
    </li>
  );
}

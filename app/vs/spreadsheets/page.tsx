import type { Metadata } from 'next';
import CallToAction from '@/components/CallToAction';
import { money } from '@/lib/money';
import { PLANS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Rotabee vs a spreadsheet: which do you need?',
  alternates: { canonical: '/vs/spreadsheets' },
  description: 'An honest comparison of a staff rota in a spreadsheet and in Rotabee, including when a spreadsheet is all you need.',
};

const ROWS: [string, string, string][] = [
  ['Cost', 'Free', `From ${money(PLANS[0].price!)} a month`],
  ['Building the week', 'Copy a tab and retype what changes', 'Copy the template and move what changes'],
  ['Telling staff', 'A photo in the group chat', 'Published to their phones, or by text'],
  ['Swaps', 'Agreed in messages, then someone updates the file', 'Asked and approved in the app'],
  ['Double bookings and short rest', 'You spot them, or you don\'t', 'Flagged before you publish'],
  ['Hours and wage cost', 'Whatever formulas you\'ve built', 'Added up as you go'],
  ['Payroll', 'Add up hours by hand', 'CSV export on Team and Group'],
  ['Flexibility', 'Lay it out any way you like', 'Built for rotas, and only rotas'],
];

export default function VsSpreadsheets() {
  return (
    <>
      <div className="mx-auto max-w-5xl space-y-12 px-4 py-14 sm:px-6">
        <header className="max-w-3xl space-y-4">
          <p className="eyebrow">Compare</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">Rotabee or a spreadsheet?</h1>
          <p className="text-lg text-muted">A spreadsheet is free and you already know it. Here&apos;s where it does the job, and where it starts costing you time.</p>
        </header>

        <div className="overflow-x-auto rounded-2xl border border-line bg-surface" tabIndex={0} role="region" aria-label="Comparison table">
          <table className="w-full text-left text-sm sm:min-w-[560px] sm:text-ui">
            <thead className="border-b border-line text-xs font-bold uppercase tracking-wider text-honey-ink">
              <tr><th scope="col" className="px-2.5 py-3 sm:p-4 font-medium"><span className="sr-only">Compare</span></th><th scope="col" className="px-2.5 py-3 sm:p-4 font-medium">Spreadsheet</th><th scope="col" className="px-2.5 py-3 sm:p-4 font-medium">Rotabee</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {ROWS.map(([label, sheet, bee]) => (
                <tr key={label}><th scope="row" className="px-2.5 py-3 sm:p-4 font-medium">{label}</th><td className="px-2.5 py-3 sm:p-4 text-muted">{sheet}</td><td className="px-2.5 py-3 sm:p-4">{bee}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-3xl border border-line bg-surface p-6">
            <h2 className="font-display text-2xl font-extrabold">Stick with the spreadsheet if</h2>
            <ul className="mt-4 space-y-2 text-muted">
              {['You have two or three staff on fixed hours', 'The rota barely changes from week to week', 'Everyone is happy checking a shared file'].map((t) => <li key={t} className="flex gap-2"><span aria-hidden="true">·</span>{t}</li>)}
            </ul>
          </section>
          <section className="rounded-3xl border border-honey bg-honey-soft p-6">
            <h2 className="font-display text-2xl font-extrabold">Move to Rotabee if</h2>
            <ul className="mt-4 space-y-2">
              {['Swaps and sick days keep changing the week', 'You find out about overtime on payday', 'Staff message you to ask when they\'re working'].map((t) => <li key={t} className="flex gap-2"><span className="text-leaf-ink" aria-hidden="true">✓</span>{t}</li>)}
            </ul>
          </section>
        </div>
      </div>
      <CallToAction />
    </>
  );
}

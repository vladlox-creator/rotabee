'use client';

import { useState } from 'react';
import Link from 'next/link';
import { money } from '@/lib/money';
import { ASSUMPTIONS, savings, type SavingsInput } from '@/lib/savings';

const SLIDERS: { key: keyof SavingsInput; label: string; min: number; max: number; step: number; unit: (v: number) => string }[] = [
  { key: 'staff', label: 'Staff on the rota', min: 2, max: 60, step: 1, unit: (v) => `${v} people` },
  { key: 'sites', label: 'Sites', min: 1, max: 6, step: 1, unit: (v) => `${v} ${v === 1 ? 'site' : 'sites'}` },
  { key: 'rotaHours', label: 'Hours a week on the rota today', min: 0.5, max: 8, step: 0.5, unit: (v) => `${v} h` },
  { key: 'percent', label: 'Rota time you think you could save', min: 10, max: 80, step: 5, unit: (v) => `${v}%` },
  { key: 'overtimeHours', label: 'Overtime hours a week today', min: 0, max: 30, step: 1, unit: (v) => `${v} h` },
  { key: 'overtimeCut', label: 'Overtime you think you could cut', min: 0, max: 80, step: 5, unit: (v) => `${v}%` },
  { key: 'wage', label: 'Average hourly wage', min: 12, max: 30, step: 0.5, unit: (v) => money(v) },
  { key: 'hourValue', label: 'What an hour of your time is worth', min: 10, max: 80, step: 5, unit: (v) => money(v) },
];

// Rough, honest maths: the assumptions are listed under the result
export default function SavingsCalculator() {
  const [v, setV] = useState<SavingsInput>({ staff: 8, sites: 1, rotaHours: 3, percent: 40, overtimeHours: 0, overtimeCut: 20, wage: 13, hourValue: 25 });
  const r = savings(v);

  return (
    <div className="grid gap-6 rounded-[32px] border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-5">
        {SLIDERS.map((s) => (
          <div key={s.key} className="grid gap-2">
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor={`calc-${s.key}`} className="font-semibold">{s.label}</label>
              <output htmlFor={`calc-${s.key}`} className="font-mono text-sm tabular-nums">{s.unit(v[s.key])}</output>
            </div>
            <input
              id={`calc-${s.key}`}
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={v[s.key]}
              onChange={(e) => setV({ ...v, [s.key]: Number(e.target.value) })}
              className="h-11 w-full cursor-pointer accent-[var(--honey)]"
            />
          </div>
        ))}
      </div>

      <div aria-live="polite" className="flex flex-col gap-4 rounded-3xl bg-strong p-6 text-on-strong">
        <p className="eyebrow eyebrow-dark">Your year with Rotabee</p>
        <p className="font-display text-5xl font-extrabold tabular-nums">{r.hoursSaved} h</p>
        <p className="-mt-2 text-on-strong/80">back from rota admin</p>
        <dl className="space-y-2 border-t border-on-strong/15 pt-4 text-ui">
          <Row label="Your time, valued" value={money(r.timeValue)} />
          <Row label="Less overtime" value={money(r.overtimeSaved)} />
          <Row label={`${r.plan.name} plan`} value={r.planCost === null ? 'Custom' : `−${money(r.planCost)}`} />
        </dl>
        <div className="mt-auto rounded-2xl bg-on-strong/10 p-4">
          {r.net === null ? (
            <p>More than 3 sites or 40 staff is a Group plan. <Link href="/demo" className="font-bold text-honey underline underline-offset-2">Book a call</Link> for a price.</p>
          ) : (
            <p className="flex items-baseline justify-between gap-3">
              <span className="font-semibold">{r.net >= 0 ? 'Net saving a year' : 'Net cost a year'}</span>
              <span className="font-display text-3xl font-extrabold tabular-nums text-honey">{money(Math.abs(r.net))}</span>
            </p>
          )}
        </div>
      </div>

      <p className="text-sm text-muted lg:col-span-2">
        How we work it out: you save {v.percent}% of your rota time and {v.overtimeCut}% of your overtime (both your guesses; overtime is paid at {ASSUMPTIONS.overtimePremium}×), over {ASSUMPTIONS.weeks} weeks. These are estimates, not a promise.
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-on-strong/80">{label}</dt>
      <dd className="font-mono tabular-nums">{value}</dd>
    </div>
  );
}

'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { money } from '@/lib/money';
import { planFor } from '@/lib/savings';
import { startTrial } from './actions';

const STEPS = ['Your business', 'Your team', 'Your plan'];
const input = 'min-h-12 w-full rounded-xl border border-line-strong bg-paper px-4 text-base outline-none transition-colors focus:border-honey';

// Three short steps; going back keeps what was typed
export default function StartForm() {
  const [step, setStep] = useState(0);
  const [business, setBusiness] = useState('');
  const [sites, setSites] = useState(1);
  const [staff, setStaff] = useState(6);
  const [error, setError] = useState('');
  const title = useRef<HTMLHeadingElement>(null);

  const plan = planFor(staff, sites);
  const go = (n: number) => {
    setError('');
    setStep(n);
    requestAnimationFrame(() => title.current?.focus());
  };
  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 0 && !business.trim()) return setError('What\'s your business called?');
    if (step === 1 && (!(sites >= 1) || !(staff >= 1))) return setError('Enter at least 1 site and 1 member of staff.');
    go(step + 1);
  };

  return (
    <div className="space-y-6 rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <ol className="flex gap-2" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? 'step' : undefined} className="flex-1 space-y-1.5">
            <span className={`block h-1.5 rounded-full ${i <= step ? 'bg-honey' : 'bg-sunken'}`} />
            <span className={`block text-xs font-semibold ${i === step ? 'text-ink' : 'text-muted'}`}>{s}</span>
          </li>
        ))}
      </ol>

      <h2 ref={title} tabIndex={-1} className="font-display text-3xl font-extrabold tracking-tight outline-none">
        {['What\'s your business called?', 'How big is your team?', plan.monthly === null ? 'You\'re a Group' : `We'd start you on ${plan.name}`][step]}
      </h2>

      {step < 2 ? (
        <form onSubmit={next} noValidate className="space-y-5">
          {step === 0 ? (
            <div className="grid gap-1.5">
              <label htmlFor="st-business" className="font-semibold">Business name</label>
              <input id="st-business" value={business} onChange={(e) => setBusiness(e.target.value)} maxLength={60} autoComplete="organization" aria-invalid={Boolean(error)} aria-describedby={error ? 'st-error' : undefined} className={input} />
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <label htmlFor="st-sites" className="font-semibold">Sites</label>
                <input id="st-sites" type="number" inputMode="numeric" min={1} max={50} value={sites || ''} onChange={(e) => setSites(Number(e.target.value))} className={input} />
              </div>
              <div className="grid gap-1.5">
                <label htmlFor="st-staff" className="font-semibold">Staff on the rota</label>
                <input id="st-staff" type="number" inputMode="numeric" min={1} max={500} value={staff || ''} onChange={(e) => setStaff(Number(e.target.value))} className={input} />
              </div>
            </div>
          )}
          {error && <p id="st-error" role="alert" className="text-sm font-semibold text-coral">{error}</p>}
          <div className="flex flex-wrap gap-3">
            {step > 0 && <button type="button" onClick={() => go(step - 1)} className="btn btn-secondary">Back</button>}
            <button className="btn btn-primary">Next</button>
          </div>
        </form>
      ) : plan.monthly === null ? (
        <div className="space-y-5">
          <p className="text-lg text-muted">More than 3 sites or 40 staff is a Group plan, priced for your business. Try the builder now, and book a call when you&apos;re ready.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => go(1)} className="btn btn-secondary">Back</button>
            <Link href="/demo" className="btn btn-primary">Book a call</Link>
            <Link href={`/try?business=${encodeURIComponent(business.trim())}`} className="btn btn-secondary">Try the builder</Link>
          </div>
        </div>
      ) : (
        <form action={startTrial} className="space-y-5">
          <input type="hidden" name="business" value={business} />
          <input type="hidden" name="sites" value={sites} />
          <input type="hidden" name="staff" value={staff} />
          <p className="text-lg text-muted">{business.trim()} has {sites} {sites === 1 ? 'site' : 'sites'} and {staff} staff, so {plan.name} fits. It&apos;s free for 14 days with no card, then {money(plan.monthly)} a month if you keep it.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => go(1)} className="btn btn-secondary">Back</button>
            <button className="btn btn-primary">Start building my rota</button>
          </div>
        </form>
      )}
    </div>
  );
}

'use client';

import { useActionState, useMemo, useState, useSyncExternalStore } from 'react';
import { saveBooking, type BookingState } from './actions';
import { KINDS } from '@/lib/reviews';

const TIMES = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30'];
const input = 'w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-base outline-none transition-colors focus:border-honey aria-[invalid=true]:border-coral';

// The next five weekdays, worked out in the visitor's browser so the dates are never stale
function nextWeekdays(today: string) {
  const days: Date[] = [];
  if (!today) return days; // server render: no dates until the browser knows "today"
  const d = new Date(today);
  while (days.length < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6 !== 0) days.push(new Date(d));
  }
  return days;
}

// A believable pattern of slots other people already took
const taken = (d: Date, t: number) => (d.getDate() * 3 + t * 5) % 7 < 2;
const plus20 = (t: string) => {
  const m = Number(t.slice(0, 2)) * 60 + Number(t.slice(3)) + 20;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
const short = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const long = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

// A calendar file for the confirmed slot, so the visitor can add it in one click
function icsHref(day: Date, time: string) {
  const [h, m] = time.split(':').map(Number);
  const start = new Date(day); start.setHours(h, m, 0, 0);
  const end = new Date(start.getTime() + 20 * 60 * 1000);
  const fmt = (x: Date) => x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rotabee//Demo//EN', 'BEGIN:VEVENT', `UID:${fmt(start)}@rotabee.example`, `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`, 'SUMMARY:Rotabee demo (20 min)', 'DESCRIPTION:Bring last week\'s rota. The video link is in your confirmation email.', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

// Stands in for the Cal.com calendar while testing on this computer
export default function LocalBooking() {
  const today = useSyncExternalStore(() => () => {}, () => new Date().toDateString(), () => '');
  const days = useMemo(() => nextWeekdays(today), [today]);
  const [pick, setPick] = useState<{ day: number; time: string } | null>(null);
  const [state, action, pending] = useActionState(saveBooking, {} as BookingState);
  const e = state.errors ?? {};
  const v = state.values ?? {};
  const when = pick && days[pick.day] ? `${long(days[pick.day])} at ${pick.time}` : '';

  if (state.ok && pick) {
    const day = days[pick.day];
    return (
      <div role="status" className="space-y-6 rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <p className="eyebrow">You&apos;re booked</p>
        {/* The confirmation looks like a shift on the rota */}
        <div className="rounded-2xl border-2 border-honey bg-honey-soft p-5">
          <p className="font-mono text-sm tabular-nums text-honey-ink">{pick.time}–{plus20(pick.time)} · 20 min</p>
          <p className="mt-1 font-display text-3xl font-extrabold">{long(day)}</p>
          <p className="mt-2 text-muted">Rotabee demo with Maya, for {state.name}. The video link arrives by email.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={icsHref(day, pick.time)} download="rotabee-demo.ics" className="btn btn-primary">Add to calendar</a>
          <a href="/inbox" className="btn btn-secondary">See it in the inbox</a>
        </div>
        <p className="text-sm text-muted">Test booking: on the live site this would also send a calendar invite and a reminder an hour before.</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-8 rounded-3xl border border-line bg-surface p-4 sm:p-7">
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-extrabold"><span className="text-honey-ink">1.</span> Pick a free slot</h2>
          <p className="text-sm text-muted">20-minute video call · your time zone</p>
        </div>

        <div role="group" aria-label="Demo slots this week" className="grid grid-cols-[52px_repeat(5,minmax(0,1fr))] gap-1.5">
          <span />
          {(days.length ? days : Array.from({ length: 5 }, () => null)).map((d, i) => (
            <span key={i} className="pb-1 text-center text-xs font-bold uppercase leading-tight text-muted">
              {d ? <>{d.toLocaleDateString('en-GB', { weekday: 'short' })}<span className="block font-display text-base normal-case text-ink">{d.getDate()}</span></> : '…'}
            </span>
          ))}
          {TIMES.map((t, ti) => (
            <div key={t} className="contents">
              <span className="flex items-center font-mono text-xs tabular-nums text-muted">{t}</span>
              {days.map((d, di) => {
                const chosen = pick?.day === di && pick.time === t;
                if (taken(d, ti)) {
                  return <span key={di} className="grid min-h-11 place-items-center rounded-lg bg-[repeating-linear-gradient(-45deg,var(--color-sunken)_0_6px,transparent_6px_12px)] text-xs font-semibold text-muted">Taken<span className="sr-only">: {short(d)} {t}</span></span>;
                }
                return (
                  <button
                    key={di}
                    type="button"
                    aria-pressed={chosen}
                    aria-label={`${short(d)} ${t}`}
                    onClick={() => setPick({ day: di, time: t })}
                    className={`press min-h-11 rounded-lg border-2 text-xs font-bold ${chosen ? 'border-honey bg-honey text-on-honey' : 'border-dashed border-line hover:border-honey hover:bg-honey-soft'}`}
                  >
                    {chosen ? 'You' : ''}
                  </button>
                );
              })}
              {days.length === 0 && Array.from({ length: 5 }, (_, i) => <span key={i} className="min-h-11 animate-pulse rounded-lg bg-sunken" />)}
            </div>
          ))}
        </div>
        <p aria-live="polite" id="bk-when-msg" className="min-h-6 font-semibold">{when ? `Selected: ${when}` : e.when ? <span className="text-coral">{e.when}</span> : <span className="font-normal text-muted">Tap a dashed slot to choose it.</span>}</p>
      </section>

      <section className={`space-y-4 transition-opacity ${when ? '' : 'opacity-50'}`}>
        <h2 className="font-display text-2xl font-extrabold"><span className="text-honey-ink">2.</span> Tell us about your business</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="bk-name" label="Your name" error={e.name}><input id="bk-name" name="name" autoComplete="name" defaultValue={v.name} aria-invalid={!!e.name} aria-describedby="bk-name-error" className={input} /></Field>
          <Field id="bk-email" label="Email" error={e.email}><input id="bk-email" name="email" type="email" autoComplete="email" defaultValue={v.email} aria-invalid={!!e.email} aria-describedby="bk-email-error" className={input} /></Field>
          <Field id="bk-business" label="Type of business">
            <select id="bk-business" name="business" defaultValue={v.business ?? ''} className={input}>
              <option value="">Choose one</option>
              {KINDS.map((k) => <option key={k}>{k}</option>)}
            </select>
          </Field>
          <Field id="bk-staff" label="How many staff?">
            <select id="bk-staff" name="staff" defaultValue={v.staff ?? ''} className={input}>
              <option value="">Choose one</option>
              {['1–5', '6–15', '16–40', 'More than 40'].map((k) => <option key={k}>{k}</option>)}
            </select>
          </Field>
          <Field id="bk-notes" label="What's hardest about your rota today?" optional wide>
            <textarea id="bk-notes" name="notes" rows={3} defaultValue={v.notes} className={input} placeholder="For example: swaps over WhatsApp, or two shops sharing staff" />
          </Field>
        </div>
      </section>

      <input type="hidden" name="when" value={when} />
      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-6">
        <button disabled={pending} className="btn btn-primary">{pending ? 'Booking…' : when ? `Book ${pick?.time} on ${short(days[pick!.day])}` : 'Book the demo'}</button>
        {Object.keys(e).length > 0 && <p role="alert" className="text-coral">{e.form ?? `Please fix the ${Object.keys(e).length === 1 ? 'highlighted field' : `${Object.keys(e).length} highlighted fields`} above.`}</p>}
      </div>
      <p className="rounded-2xl bg-honey-soft p-4 text-sm text-honey-ink">
        <strong>Test booking.</strong> Cal.com isn&apos;t connected on this computer, so bookings are saved to the local inbox.
      </p>
    </form>
  );
}

function Field({ id, label, optional, wide, error, children }: { id: string; label: string; optional?: boolean; wide?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className={`grid gap-1.5 ${wide ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={id} className="font-semibold">{label} {optional && <span className="font-normal text-muted">(optional)</span>}</label>
      {children}
      {error !== undefined || !optional ? <p id={`${id}-error`} className="min-h-5 text-sm text-coral">{error}</p> : null}
    </div>
  );
}

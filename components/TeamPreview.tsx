'use client';

import { useRef, useState } from 'react';
import { money as pounds } from '@/lib/money';
import { CONTRACT_HOURS, DAYS, PEOPLE, SHIFTS, hours, moveShift, pad, weekCost } from '@/lib/rota';

type View = 'employee' | 'manager';
const VIEWS: [View, string][] = [['employee', 'Employee'], ['manager', 'Manager']];

const money = (n: number) => pounds(n, 2);
const time = (s: { start: number; end: number }) => `${pad(s.start)}–${pad(s.end)}`;

// The same example week as the rota at the top of the page: Sam's phone, and the manager's
const SAM = 1;
const samShifts = SHIFTS.filter((s) => s.who === SAM);
const [nextShift] = samShifts;
const lastShift = samShifts[samShifts.length - 1];
const swapShift = SHIFTS.find((s) => s.id === 'tue')!;
const swapLabel = `${DAYS[swapShift.day]} ${time(swapShift)}`;
const swapped = moveShift(SHIFTS, swapShift.id, SAM);
const swapCost = weekCost(swapped, PEOPLE) - weekCost(SHIFTS, PEOPLE);

// One phone, two perspectives. The buttons inside work, but only change this preview.
export default function TeamPreview() {
  const [view, setView] = useState<View>('employee');
  const [swap, setSwap] = useState<'open' | 'accepted' | 'declined'>('open');
  const [approved, setApproved] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const rota = approved ? swapped : SHIFTS;
  const totalHours = PEOPLE.reduce((sum, _, i) => sum + hours(rota, i), 0);
  const over = PEOPLE.filter((_, i) => hours(rota, i) > CONTRACT_HOURS);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = VIEWS.length - 1;
    const n = ({ ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last } as Record<string, number>)[e.key];
    if (n === undefined) return;
    e.preventDefault();
    setView(VIEWS[n][0]);
    tabs.current[n]?.focus();
  };

  return (
    <div className="mx-auto w-full max-w-[300px] space-y-4">
      <div role="tablist" aria-label="Preview as" className="grid grid-cols-2 gap-1 rounded-full border border-line bg-paper p-1">
        {VIEWS.map(([id, name], i) => (
          <button
            key={id}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`tp-tab-${id}`}
            aria-selected={view === id}
            aria-controls="tp-panel"
            tabIndex={view === id ? 0 : -1}
            onClick={() => setView(id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`min-h-11 rounded-full text-sm font-bold transition-colors ${view === id ? 'bg-ink text-paper' : 'text-muted hover:text-ink'}`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* A phone drawn in CSS, so it follows the theme and needs no image */}
      <div className="rounded-[44px] border-[10px] border-ink bg-paper p-4 shadow-card">
        <div aria-hidden="true" className="mx-auto mb-4 h-5 w-24 rounded-full bg-ink" />
        <div id="tp-panel" role="tabpanel" aria-labelledby={`tp-tab-${view}`} className="min-h-[430px] space-y-3">
          {view === 'employee' ? (
            <>
              <p role="status" className="rounded-xl bg-leaf-soft px-3 py-2 text-xs font-semibold text-leaf-ink">● Rota updated: {DAYS[lastShift.day]} is now {time(lastShift)}</p>
              <div>
                <p className="text-xs font-semibold text-muted">Hi {PEOPLE[SAM].name}</p>
                <p className="font-display text-xl font-extrabold">Next shift</p>
              </div>
              <div className="rounded-2xl bg-ink p-3 text-paper">
                <p className="text-xs font-semibold opacity-80">{DAYS[nextShift.day]} · {nextShift.end - nextShift.start} hours</p>
                <p className="font-mono text-lg tabular-nums">{time(nextShift)}</p>
              </div>
              <ul className="space-y-1.5">
                {samShifts.map((s) => (
                  <li key={s.id} className="flex items-center justify-between rounded-xl border-2 border-leaf bg-leaf-soft px-3 py-1.5 text-xs">
                    <span className="font-semibold">{DAYS[s.day]}</span><span className="font-mono tabular-nums">{time(s)}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-xl border border-line bg-surface p-3">
                <p className="text-xs font-bold">Swap request from {PEOPLE[swapShift.who].name}</p>
                <p className="text-xs text-muted">Can you take {swapLabel}?</p>
                {swap === 'open' ? (
                  <div className="mt-2 flex gap-2">
                    <button type="button" onClick={() => setSwap('accepted')} className="press min-h-9 rounded-full bg-ink px-3 text-xs font-bold text-paper">Accept</button>
                    <button type="button" onClick={() => setSwap('declined')} className="press min-h-9 rounded-full border border-line-strong px-3 text-xs font-bold">Decline</button>
                  </div>
                ) : (
                  <p className="mt-2 flex items-center justify-between text-xs font-semibold text-leaf-ink">
                    {swap === 'accepted' ? '✓ Sent to your manager to approve' : `Declined. ${PEOPLE[swapShift.who].name} has been told.`}
                    <button type="button" onClick={() => setSwap('open')} className="min-h-9 px-1 text-muted underline">Undo</button>
                  </p>
                )}
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-xs font-semibold text-muted">Example café · this week</p>
                <p className="font-display text-xl font-extrabold">Needs you</p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-3">
                <p className="text-xs font-bold">Swap: {PEOPLE[swapShift.who].name} → {PEOPLE[SAM].name}</p>
                <p className="text-xs text-muted">{swapLabel} · {swapCost < 0 ? `saves ${money(-swapCost)}` : `costs ${money(swapCost)}`}</p>
                {approved ? (
                  <p className="mt-2 flex items-center justify-between text-xs font-semibold text-leaf-ink">✓ Approved. Both have been notified.
                    <button type="button" onClick={() => setApproved(false)} className="min-h-9 px-1 text-muted underline">Undo</button>
                  </p>
                ) : (
                  <button type="button" onClick={() => setApproved(true)} className="press mt-2 min-h-9 rounded-full bg-ink px-3 text-xs font-bold text-paper">Approve</button>
                )}
              </div>
              <div className="rounded-xl border-2 border-dashed border-coral p-3">
                <p className="text-xs font-bold text-coral">OPEN SHIFT · Sat</p>
                <p className="text-xs">16:00–20:00 · sent to {PEOPLE.map((p) => p.name).join(' and ')}</p>
              </div>
              <dl className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-sunken p-3"><dt className="text-muted">Labour this week</dt><dd className="font-mono text-base font-semibold tabular-nums">{money(weekCost(rota, PEOPLE))}</dd></div>
                <div className="rounded-xl bg-sunken p-3"><dt className="text-muted">Hours planned</dt><dd className="font-mono text-base font-semibold tabular-nums">{totalHours}h</dd></div>
              </dl>
              <p className="rounded-xl bg-honey-soft px-3 py-2 text-xs font-semibold text-honey-ink">
                {over.length ? `! ${over.map((p) => p.name).join(' and ')} over the ${CONTRACT_HOURS}h contract` : PEOPLE.map((p, i) => `${p.name} ${hours(rota, i)}h`).join(' · ') + ` of ${CONTRACT_HOURS}h`}
              </p>
            </>
          )}
        </div>
      </div>
      <p className="text-center text-xs text-muted">Example screens with sample data</p>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { flushSync } from 'react-dom';
import { money as pounds } from '@/lib/money';
import { CONTRACT_HOURS, DAYS, PEOPLE, SHIFTS, hours, movedIds, moveShift, pad, weekCost, type Shift } from '@/lib/rota';

const TONES = ['bg-honey-soft border-honey', 'bg-leaf-soft border-leaf'];
const money = (n: number) => pounds(n, 2);
const label = (s: Shift) => `${DAYS[s.day]} ${pad(s.start)}–${pad(s.end)}`;

// Select a shift, then move it to the other person (tap "Move here", the button, or drag on desktop).
// Moved shifts stay marked, and a confirmation says what changed in hours and cost.
export default function MiniRota() {
  const [shifts, setShifts] = useState(SHIFTS);
  const [selected, setSelected] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [ok, setOk] = useState(false); // last note was a successful move

  const moved = movedIds(SHIFTS, shifts);
  const cost = weekCost(shifts, PEOPLE);
  const delta = cost - weekCost(SHIFTS, PEOPLE);
  const pick = shifts.find((s) => s.id === selected);

  // The button that was pressed goes away, so keyboard users continue from the shift itself
  const update = (id: string, change: () => void) => {
    flushSync(change);
    document.getElementById(`mini-${id}`)?.focus({ preventScroll: true });
  };
  const give = (id: string, who: number) => {
    const s = shifts.find((x) => x.id === id)!;
    if (s.who === who) return;
    const next = moveShift(shifts, id, who);
    const h = hours(next, who);
    const extra = weekCost(next, PEOPLE) - weekCost(shifts, PEOPLE);
    update(id, () => {
      setShifts(next);
      setSelected(null);
      setOk(true);
      setNote(`${label(s)} moved to ${PEOPLE[who].name}. ${PEOPLE[who].name} is now on ${h}h${h > CONTRACT_HOURS ? `, over the ${CONTRACT_HOURS}h contract` : ''}. Cost ${extra >= 0 ? '+' : '−'}${money(Math.abs(extra))}.`);
    });
  };
  const reset = () => { setShifts(SHIFTS); setSelected(null); setOk(false); setNote('Rota reset to the original week.'); };

  return (
    <div
      className="rounded-[28px] border border-line bg-surface p-3 shadow-card sm:p-5"
      onKeyDown={(e) => { if (e.key === 'Escape' && selected) update(selected, () => { setSelected(null); setOk(false); setNote('Selection cancelled.'); }); }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-3">
        <div>
          <p className="font-display text-lg font-extrabold">This week · Example café</p>
          <p className="text-xs text-muted">Sample data. Tap a shift, then move it.</p>
        </div>
        <button type="button" onClick={reset} disabled={moved.size === 0 && !selected} className="press min-h-11 rounded-full border border-line px-4 text-sm font-semibold hover:border-line-strong disabled:opacity-50">
          Reset
        </button>
      </div>

      <div role="table" aria-label="Example rota for the week" className="grid grid-cols-[40px_1fr_1fr] gap-1.5 text-sm">
        <div role="row" className="contents">
          <span role="columnheader"><span className="sr-only">Day</span></span>
          {PEOPLE.map((p, i) => (
            <span key={p.name} role="columnheader" className="flex flex-wrap items-baseline gap-x-2 px-2 pb-1">
              <span className="flex items-center gap-1.5 font-semibold"><span className={`size-2.5 rounded-full ${i ? 'bg-leaf' : 'bg-honey'}`} aria-hidden="true" />{p.name}</span>
              <span className="font-mono text-xs text-muted">{money(p.rate)}/h</span>
            </span>
          ))}
        </div>

        {DAYS.map((day, d) => {
          const shift = shifts.find((s) => s.day === d)!;
          return (
            <div role="row" key={day} className="contents">
              <span role="rowheader" className="flex items-center font-mono text-xs uppercase text-muted">{day}</span>
              {PEOPLE.map((p, who) => {
                const target = (selected === shift.id || dragging === shift.id) && shift.who !== who;
                return (
                  <div
                    role="cell"
                    key={p.name}
                    onDragOver={(e) => { if (dragging === shift.id && shift.who !== who) e.preventDefault(); }}
                    onDrop={() => { give(shift.id, who); setDragging(null); }}
                    className={`min-h-12 rounded-xl border border-dashed transition-colors ${target ? 'border-honey bg-honey-soft/50' : 'border-line'}`}
                  >
                    {shift.who === who ? (
                      <button
                        type="button"
                        id={`mini-${shift.id}`}
                        draggable
                        onDragStart={() => { setDragging(shift.id); setSelected(shift.id); }}
                        onDragEnd={() => { setDragging(null); setSelected(null); }}
                        onClick={() => setSelected(selected === shift.id ? null : shift.id)}
                        aria-pressed={selected === shift.id}
                        aria-label={`${pad(shift.start)}–${pad(shift.end)} ${shift.end - shift.start}h${moved.has(shift.id) ? ' Moved' : ''}, ${DAYS[shift.day]}, ${p.name}. Select to move.`}
                        className={`press relative flex size-full min-h-12 cursor-grab flex-wrap items-center justify-between gap-x-2 rounded-xl border-2 px-2.5 py-1.5 text-left font-mono text-xs tabular-nums active:cursor-grabbing ${TONES[who]} ${selected === shift.id ? 'shadow-card ring-2 ring-ink ring-offset-2 ring-offset-surface' : 'hover:shadow-card'}`}
                      >
                        <span>{pad(shift.start)}–{pad(shift.end)}</span>{' '}
                        <span className="text-muted">{shift.end - shift.start}h</span>
                        {moved.has(shift.id) && <span className="absolute -right-1.5 -top-2 rounded-full bg-ink px-1.5 font-sans text-xs font-bold leading-4 text-paper">Moved</span>}
                      </button>
                    ) : target ? (
                      <button type="button" onClick={() => give(shift.id, who)} aria-label={`Move ${label(shift)} to ${p.name}`} className="press grid size-full min-h-12 place-items-center rounded-xl text-xs font-bold text-honey-ink">
                        Move here
                      </button>
                    ) : null}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Selection bar: a clear, keyboard-friendly way to finish the move */}
      <div className="mt-3 min-h-12">
        {pick ? (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-honey bg-honey-soft px-3 py-2">
            <p className="text-sm"><span className="font-semibold">{label(pick)}</span> · {PEOPLE[pick.who].name}</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => give(pick.id, 1 - pick.who)} className="btn btn-primary min-h-10 px-4 text-sm">Give to {PEOPLE[1 - pick.who].name}</button>
              <button type="button" onClick={() => update(pick.id, () => setSelected(null))} className="btn btn-secondary min-h-10 px-4 text-sm">Cancel</button>
            </div>
          </div>
        ) : (
          <p role="status" className={`flex min-h-12 items-center gap-2 rounded-xl px-3 text-sm ${ok ? 'bg-leaf-soft text-leaf-ink' : 'text-muted'}`}>
            {ok ? <span aria-hidden="true">✓</span> : null}
            {note || 'Nothing moved yet.'}
          </p>
        )}
      </div>

      <div className="mt-2 grid grid-cols-[40px_1fr_1fr] gap-1.5 border-t border-line pt-3">
        <span className="self-center font-mono text-xs uppercase text-muted">Total</span>
        {PEOPLE.map((p, i) => {
          const h = hours(shifts, i);
          const over = h > CONTRACT_HOURS;
          return (
            <p key={p.name} className="px-2 font-mono text-sm tabular-nums">
              <span className={over ? 'font-semibold text-coral' : ''}>{h}h</span>
              {over && <span className="block font-sans text-xs text-coral">Over {CONTRACT_HOURS}h contract</span>}
            </p>
          );
        })}
      </div>
      <p className="mt-3 flex flex-wrap items-baseline justify-between gap-2 rounded-xl bg-sunken px-3 py-2.5 text-sm">
        <span className="text-muted">Labour cost this week</span>
        <span className="font-mono tabular-nums">
          <span className="text-base font-semibold">{money(cost)}</span>
          {delta !== 0 && <span className={`ml-2 text-xs ${delta > 0 ? 'text-coral' : 'text-leaf-ink'}`}>{delta > 0 ? '+' : '−'}{money(Math.abs(delta))} vs start</span>}
        </span>
      </p>
    </div>
  );
}

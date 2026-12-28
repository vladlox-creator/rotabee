'use client';

import { useState, type RefObject } from 'react';
import { DAY_NAMES, newId, type Staff } from '@/lib/builder';

type Row = { id: string; name: string; role: string; rate: string; contract: string; off: number[] };
const toRow = (p: Staff): Row => ({ ...p, rate: String(p.rate), contract: String(p.contract), off: p.off ?? [] });
const field = 'min-h-11 w-full min-w-0 rounded-xl border border-line-strong bg-surface px-3 aria-[invalid=true]:border-coral';

// What stops the team being saved, and in which box
function problem(rows: Row[]): { id: string; box: 'name' | 'rate' | 'contract'; text: string } | null {
  for (const r of rows) {
    const name = r.name.trim();
    if (!name) return { id: r.id, box: 'name', text: 'Everyone needs a name.' };
    if (rows.some((x) => x.id !== r.id && x.name.trim().toLowerCase() === name.toLowerCase())) return { id: r.id, box: 'name', text: `There are two people called ${name}. Add a last initial so staff can tell them apart.` };
    if (!r.rate || !(Number(r.rate) >= 0 && Number(r.rate) <= 500)) return { id: r.id, box: 'rate', text: `Enter ${name}'s hourly pay, like 12.50.` };
    if (!r.contract || !(Number(r.contract) >= 0 && Number(r.contract) <= 100)) return { id: r.id, box: 'contract', text: `Enter ${name}'s hours a week, from 0 to 100.` };
  }
  return null;
}

export default function TeamDialog({ dialog, staff, onSave }: { dialog: RefObject<HTMLDialogElement | null>; staff: Staff[]; onSave: (staff: Staff[]) => void }) {
  const [rows, setRows] = useState(() => staff.map(toRow));
  const [bad, setBad] = useState<ReturnType<typeof problem>>(null);

  const change = (id: string, next: Partial<Row>) => { setRows(rows.map((r) => (r.id === id ? { ...r, ...next } : r))); setBad(null); };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const found = problem(rows);
    setBad(found);
    if (found) return document.getElementById(`tm-${found.box}-${found.id}`)?.focus();
    onSave(rows.map((r) => ({ id: r.id, name: r.name.trim(), role: r.role.trim() || 'Staff', rate: Number(r.rate), contract: Number(r.contract), off: r.off })));
    dialog.current?.close();
  };
  const input = (r: Row, box: 'name' | 'role' | 'rate' | 'contract', label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="grid gap-1">
      <label htmlFor={`tm-${box}-${r.id}`} className="text-sm font-semibold">{label}</label>
      <input id={`tm-${box}-${r.id}`} value={r[box]} onChange={(e) => change(r.id, { [box]: e.target.value })} aria-invalid={bad?.id === r.id && bad.box === box} aria-describedby={bad?.id === r.id && bad.box === box ? 'tm-error' : undefined} className={field} {...extra} />
    </div>
  );

  return (
    <form onSubmit={save} noValidate className="space-y-4">
      <h2 id="tm-title" className="font-display text-2xl font-extrabold">Your team</h2>
      <p className="text-ui text-muted">Pay and hours are used for the cost and the overtime warnings. Days off are the days someone never works.</p>
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.id} className="space-y-3 rounded-2xl border border-line bg-paper p-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1.4fr_1.2fr_1fr_1fr]">
              {input(r, 'name', 'Name', { maxLength: 40, autoComplete: 'off' })}
              {input(r, 'role', 'Role', { maxLength: 40, autoComplete: 'off' })}
              {input(r, 'rate', 'Pay per hour, £', { inputMode: 'decimal' })}
              {input(r, 'contract', 'Hours a week', { inputMode: 'decimal' })}
            </div>
            {bad?.id === r.id && <p id="tm-error" role="alert" className="text-sm font-semibold text-coral">{bad.text}</p>}
            <div className="flex flex-wrap items-end justify-between gap-3">
              <fieldset className="min-w-0 max-sm:w-full">
                <legend className="text-sm font-semibold">Days off</legend>
                <div className="mt-1 grid grid-cols-7 gap-1">
                  {DAY_NAMES.map((d, i) => (
                    <label key={d} className="grid min-h-11 cursor-pointer sm:min-w-11 place-items-center rounded-lg border border-line-strong px-1 text-xs font-semibold has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-honey">
                      <input type="checkbox" className="sr-only" checked={r.off.includes(i)} onChange={(e) => change(r.id, { off: e.target.checked ? [...r.off, i].sort() : r.off.filter((x) => x !== i) })} />
                      {d}
                    </label>
                  ))}
                </div>
              </fieldset>
              {rows.length > 1 && <button type="button" onClick={() => { setRows(rows.filter((x) => x.id !== r.id)); setBad(null); }} aria-label={`Remove ${r.name || 'this person'}`} className="min-h-11 text-ui font-semibold text-coral underline underline-offset-2">Remove</button>}
            </div>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setRows([...rows, { id: newId(), name: '', role: '', rate: '13', contract: '40', off: [] }])} className="min-h-11 w-full rounded-2xl border border-dashed border-line-strong font-semibold">+ Add a person</button>
      <p className="text-sm text-muted">If you remove someone, their shifts stay on the rota as open shifts.</p>
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-primary min-h-11 px-5 text-ui">Save team</button>
        <button type="button" onClick={() => dialog.current?.close()} className="btn btn-secondary min-h-11 px-5 text-ui">Cancel</button>
      </div>
    </form>
  );
}

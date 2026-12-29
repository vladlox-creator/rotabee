'use client';

import { useEffect, useRef, useState } from 'react';
import { DAY_NAMES, EXAMPLE_PASTE, OPENING, checkRota, clock, dayCost, hoursFor, isBusy, newId, parsePaste, short, toCsv, weekCost, type BShift, type Parsed } from '@/lib/builder';
import TeamDialog from './TeamDialog';
import { money } from '@/lib/money';
import { EMPTY_WEEK, copyShifts, dateOf, freshStart, lastPlanned, mondayOf, moveWeek, openLeavers, readSaved, weekLabel, type Saved, type Week } from '@/lib/weeks';

// ponytail: saved in this browser only. A real product needs accounts and a database behind this.
const KEY = 'rotabee-try';
const thisWeek = () => mondayOf(new Date());
const load = (): Saved => {
  try { return readSaved(localStorage.getItem(KEY), thisWeek()); } catch { return freshStart(thisWeek()); }
};
const save = (s: Saved) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked: the page still works until reload */ } };

const fromTime = (t: string) => { const [h, m] = t.split(':').map(Number); return h + (m || 0) / 60; };
const sameWeek = (a: BShift[], b: BShift[]) => JSON.stringify(a) === JSON.stringify(b);
// Actions used now and then look like links, so Publish is the one that stands out
const QUIET = 'min-h-11 px-2 text-ui font-semibold underline underline-offset-2 aria-disabled:cursor-default aria-disabled:no-underline aria-disabled:opacity-50 print:hidden';
const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const foundText = (p: Parsed) => `${count(p.shifts.length, 'shift', 'shifts')} for ${count(p.staff.length, 'person', 'people')}`;
const WARN_LABEL = { over: 'Overtime', rest: 'Short rest', clash: 'Double booked', off: 'Day off', gap: 'Gap', open: 'Open shift' };

// A new shift can go on several days at once; an existing one is always on one
type Draft = { id: string | null; days: number[]; start: string; end: string; staff: string };

export default function RotaBuilder() {
  const [state, setState] = useState<Saved>(load);
  const [history, setHistory] = useState<{ state: Saved; week: string }[]>([]); // ponytail: the last 20 changes, this visit only
  const [week, setWeek] = useState(thisWeek); // the week on screen, by its Monday
  const { staff, weeks } = state;
  const { shifts, published } = weeks[week] ?? EMPTY_WEEK;
  const lastWeek = weeks[moveWeek(week, -1)]?.shifts;
  const copyFrom = lastPlanned(weeks, week);
  // ?business= arrives from the checkout, and is remembered from then on
  const [business] = useState(() => new URLSearchParams(location.search).get('business')?.slice(0, 60) || state.business);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [day, setDay] = useState(() => (new Date().getDay() + 6) % 7); // the day shown on phones
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState<string | null>(null);
  const [chosen, setViewer] = useState('');
  // Undo or an import can take the chosen person off the team, so fall back to the first one
  const viewer = staff.find((p) => p.id === chosen)?.id ?? staff[0]?.id ?? '';
  const [note, setNote] = useState('');
  const [pasteText, setPasteText] = useState('');
  const [parsed, setParsed] = useState<Parsed | null>(null);
  const shiftDialog = useRef<HTMLDialogElement>(null);
  const pasteDialog = useRef<HTMLDialogElement>(null);
  const teamDialog = useRef<HTMLDialogElement>(null);
  const [teamOpens, setTeamOpens] = useState(0); // a new number gives the form a fresh copy of the team

  // Saved in another tab: show it here too, or the next change here would undo it.
  // The undo steps are from before that change, so they go.
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key !== KEY) return;
      setState(load());
      setHistory([]);
      setNote('Updated from another tab.');
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const update = (next: Partial<Saved>, message = '') => {
    const merged = { ...state, business, ...next };
    setHistory((past) => [...past.slice(-19), { state, week }]);
    setState(merged);
    save(merged);
    setNote(message);
  };

  const updateWeek = (next: Partial<Week>, message = '', rest: Partial<Saved> = {}) =>
    update({ ...rest, weeks: { ...weeks, [week]: { shifts, published, ...next } } }, message);
  const goTo = (next: string) => { setWeek(next); setNote(''); };

  const undo = () => {
    const last = history.at(-1);
    if (!last) return;
    setHistory(history.slice(0, -1));
    setState(last.state);
    setWeek(last.week); // go back to the week that changed, so the undo can be seen
    save(last.state);
    setNote('Undid the last change.');
  };

  const warnings = checkRota(shifts, staff, lastWeek);
  const flagged = new Set(warnings.filter((w) => w.kind === 'rest' || w.kind === 'clash' || w.kind === 'off').flatMap((w) => w.shifts));
  const unpublished = !sameWeek(shifts, published);
  const nameOf = (id: string | null) => staff.find((p) => p.id === id)?.name ?? 'Open shift';

  const openShift = (d: Draft) => { setDraft(d); setError(''); shiftDialog.current?.showModal(); };
  const addAt = (day: number, who: string) => openShift({ id: null, days: [day], start: '09:00', end: '17:00', staff: who });
  const edit = (s: BShift) => openShift({ id: s.id, days: [s.day], start: clock(s.start), end: clock(s.end % 24), staff: s.staff ?? '' });

  // Closing puts the focus back on the shift. If the shift is about to leave that cell, its "+" gets the focus instead.
  const closeShift = (leaves: boolean) => {
    shiftDialog.current?.close();
    if (leaves) document.activeElement?.parentElement?.querySelector<HTMLElement>('button:last-of-type')?.focus();
  };
  const saveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const start = fromTime(draft.start);
    const end = fromTime(draft.end) || 24; // 00:00 is midnight at the end of the day
    if (!draft.start || !draft.end || end <= start) return setError('The shift must end after it starts, at midnight at the latest. Overnight shifts aren\'t supported in this demo.');
    if (!draft.days.length) return setError('Pick at least one day.');
    const made: BShift[] = draft.days.map((day) => ({ id: draft.id ?? newId(), day, start, end, staff: draft.staff || null }));
    updateWeek({ shifts: draft.id ? shifts.map((s) => (s.id === draft.id ? made[0] : s)) : [...shifts, ...made] }, draft.id ? 'Shift updated.' : made.length > 1 ? `${made.length} shifts added.` : 'Shift added.');
    const before = shifts.find((s) => s.id === draft.id);
    closeShift(Boolean(before) && (before!.day !== made[0].day || before!.staff !== made[0].staff));
  };
  const remove = () => {
    if (!draft?.id) return;
    updateWeek({ shifts: shifts.filter((s) => s.id !== draft.id) }, 'Shift deleted.');
    closeShift(true);
  };
  const drop = (day: number, who: string) => {
    const s = shifts.find((x) => x.id === dragging);
    if (s && (s.day !== day || (s.staff ?? '') !== who)) updateWeek({ shifts: shifts.map((x) => (x === s ? { ...s, day, staff: who || null } : x)) }, 'Shift moved.');
    setDragging(null);
  };

  // Publish and Undo are aria-disabled, not disabled: a disabled button drops the keyboard focus it was pressed with
  const publish = () => { if (unpublished) updateWeek({ published: shifts }, 'Published. The phone preview now shows this week.'); };
  const reset = () => { const { staff, weeks } = freshStart(thisWeek()); update({ staff, weeks }, 'Back to the example week.'); setWeek(thisWeek()); };
  const copyLast = () => {
    if (copyFrom) updateWeek({ shifts: copyShifts(weeks[copyFrom].shifts, staff) }, `Copied ${weekLabel(copyFrom)}. Staff see it when you publish.`);
  };
  // Staff tap an open shift on their phone: it's theirs, and everyone sees it straight away
  const take = (id: string) => {
    const next = (list: BShift[]) => list.map((s) => (s.id === id ? { ...s, staff: viewer } : s));
    updateWeek({ shifts: next(shifts), published: next(published) }, `${nameOf(viewer)} took the open shift.`);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([toCsv(shifts, staff, week)], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `rotabee-${week}.csv` });
    document.body.append(a);
    a.click();
    a.remove();
    // Safari reads the file after the click returns, so the link has to outlive it
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNote(`Downloaded rotabee-${week}.csv.`);
  };

  const openPaste = () => { setPasteText(''); setParsed(null); pasteDialog.current?.showModal(); };
  const importPaste = () => {
    if (!parsed?.shifts.length) return;
    // People who aren't in the spreadsheet stay in the team: they may just be off this week
    const added = parsed.staff.filter((p) => !staff.some((x) => x.id === p.id));
    updateWeek({ shifts: parsed.shifts }, `Imported ${foundText(parsed)}.${added.length ? ` New in the team: ${added.map((p) => p.name).join(', ')}.` : ''} Publish when you're happy.`, { staff: [...staff, ...added] });
    pasteDialog.current?.close();
  };

  const myWeek = published.filter((s) => s.staff === viewer).sort((a, b) => a.day - b.day || a.start - b.start);
  const openShifts = published.filter((s) => !s.staff);
  const rows = [...staff.map((p) => ({ id: p.id, p })), { id: '', p: null }];
  const shiftLabel = (s: BShift, shown: string) => `${shown}, ${nameOf(s.staff)}, ${DAY_NAMES[s.day]}${flagged.has(s.id) ? ', has a warning' : ''}. Edit shift.`;
  const shiftTone = (s: BShift) => (!s.staff ? 'border-dashed border-coral bg-surface' : flagged.has(s.id) ? 'border-coral bg-surface' : staff.findIndex((x) => x.id === s.staff) % 2 ? 'border-leaf bg-leaf-soft' : 'border-honey bg-honey-soft');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display text-2xl font-extrabold">{business || 'Example café'}</p>
          {/* The hint makes way for the last action's message, so neither needs a line of its own */}
          <div className="min-h-10 text-sm wrap-anywhere sm:min-h-5">
            <p role="status" className="font-semibold text-leaf-ink print:hidden">{note}</p>
            <p className={`text-muted ${note ? 'hidden print:block' : ''}`}>Open {clock(OPENING[0])}–{clock(OPENING[1])} every day · tap a shift to change it, or a + to add one</p>
          </div>
        </div>
        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap print:hidden">
          <button type="button" onClick={() => { setTeamOpens(teamOpens + 1); teamDialog.current?.showModal(); }} className="btn btn-secondary min-h-11 px-3! text-ui leading-tight sm:px-[22px]!">Edit team</button>
          <button type="button" onClick={openPaste} className="btn btn-secondary min-h-11 px-3! text-ui leading-tight sm:px-[22px]!">Paste a spreadsheet</button>
          <button type="button" onClick={publish} aria-disabled={!unpublished} className={`btn btn-primary col-span-2 min-h-11 px-3! text-ui leading-tight sm:min-w-36 sm:px-[22px]! aria-disabled:cursor-default ${shifts.length ? 'aria-disabled:bg-leaf-soft! aria-disabled:text-leaf-ink! aria-disabled:opacity-100' : 'aria-disabled:opacity-60'}`}>{unpublished || !shifts.length ? 'Publish week' : '✓ Published'}</button>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => goTo(moveWeek(week, -1))} aria-label="Previous week" className="btn btn-secondary size-11 min-h-11 px-0! print:hidden">←</button>
          <h2 aria-live="polite" className="min-w-52 text-center font-display text-lg font-extrabold tabular-nums print:text-left">{weekLabel(week)}</h2>
          <button type="button" onClick={() => goTo(moveWeek(week, 1))} aria-label="Next week" className="btn btn-secondary size-11 min-h-11 px-0! print:hidden">→</button>
          {week !== thisWeek() && <button type="button" onClick={() => goTo(thisWeek())} className={QUIET}>This week</button>}
          {shifts.length > 0 && copyFrom && <button type="button" onClick={copyLast} className={QUIET}>Replace with {copyFrom === moveWeek(week, -1) ? 'last week' : weekLabel(copyFrom)}</button>}
        </div>
        <div className="-mx-2 flex flex-wrap items-center">
          <button type="button" onClick={undo} aria-disabled={!history.length} className={QUIET}>Undo</button>
          <button type="button" onClick={download} className={QUIET}>Download CSV</button>
          <button type="button" onClick={() => window.print()} className={QUIET}>Print</button>
          <button type="button" onClick={reset} className={QUIET}>Reset</button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_260px] xl:gap-4">
        <div className="min-w-0 space-y-6">
          {/* Phones: one day at a time. Moving a shift is done from its edit dialog, since dragging needs a mouse. */}
          <div className="space-y-3 md:hidden print:hidden">
            <div role="group" aria-label="Day to show" className="grid grid-cols-7 gap-1">
              {DAY_NAMES.map((d, i) => (
                <button key={d} type="button" onClick={() => setDay(i)} aria-pressed={day === i} className={`press relative min-h-11 rounded-xl border font-mono text-xs uppercase ${day === i ? 'border-ink bg-ink text-paper' : 'border-line bg-surface text-muted'}`}>
                  {d}<span className="block tabular-nums">{dateOf(week, i).getDate()}</span>
                  {shifts.some((s) => s.day === i && (!s.staff || flagged.has(s.id))) && <span className="absolute right-1 top-1 size-1.5 rounded-full bg-coral"><span className="sr-only">, needs a look</span></span>}
                </button>
              ))}
            </div>
            <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface text-sm">
              {rows.map(({ id, p }) => (
                <li key={id || 'open'} className="flex items-start gap-3 p-3">
                  <div className="w-24 shrink-0 wrap-anywhere">
                    <span className="block font-semibold">{p ? p.name : 'Open shifts'}</span>
                    {p && <span className="block text-xs text-muted">{p.role}</span>}
                    {p && <span className={`font-mono text-xs tabular-nums ${hoursFor(shifts, p.id) > p.contract ? 'font-semibold text-coral' : 'text-muted'}`}>{hoursFor(shifts, p.id)}/{p.contract}h</span>}
                  </div>
                  <div className="grid min-w-0 flex-1 gap-1.5">
                    {shifts.filter((s) => s.day === day && (s.staff ?? '') === id).map((s) => (
                      <button key={s.id} type="button" onClick={() => edit(s)} aria-label={shiftLabel(s, `${clock(s.start)}–${clock(s.end)}`)} className={`press min-h-11 rounded-lg border-2 px-3 text-left font-mono tabular-nums ${shiftTone(s)}`}>
                        {clock(s.start)}–{clock(s.end)}
                      </button>
                    ))}
                    <button type="button" onClick={() => addAt(day, id)} aria-label={`Add a shift for ${p ? p.name : 'anyone'} on ${DAY_NAMES[day]}`} className="min-h-11 rounded-lg border border-dashed border-line-strong text-muted">+ Add{p?.off?.includes(day) ? ' (day off)' : ''}</button>
                  </div>
                </li>
              ))}
              <li className="flex items-center justify-between bg-sunken p-3 font-semibold">
                <span>{DAY_NAMES[day]} cost</span>
                <span className="font-mono tabular-nums">{money(dayCost(shifts, staff, day))}</span>
              </li>
            </ul>
          </div>

          <div className="hidden overflow-x-auto rounded-3xl border border-line bg-surface md:block print:block" tabIndex={0} role="region" aria-label="Rota for the week, scrolls sideways">
            <table className="w-full min-w-[820px] border-collapse text-sm print:min-w-0">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="sticky left-0 z-10 w-32 bg-surface p-3 text-left font-semibold"><span className="sr-only">Person</span></th>
                  {DAY_NAMES.map((d, i) => <th key={d} scope="col" className="p-2 text-left font-mono text-xs uppercase text-muted">{d} {dateOf(week, i).getDate()}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map(({ id, p }) => (
                  <tr key={id || 'open'} className="border-b border-line last:border-0">
                    <th scope="row" className="sticky left-0 z-10 bg-surface p-3 text-left align-top font-normal wrap-anywhere">
                      <span className="block font-semibold">{p ? p.name : 'Open shifts'}</span>
                      {p && <span className="block text-xs text-muted">{p.role}</span>}
                      {p && <span className={`font-mono text-xs tabular-nums ${hoursFor(shifts, p.id) > p.contract ? 'font-semibold text-coral' : 'text-muted'}`}>{hoursFor(shifts, p.id)}/{p.contract}h</span>}
                    </th>
                    {DAY_NAMES.map((d, day) => (
                      <td key={d} className={`p-1 align-top ${p?.off?.includes(day) ? 'bg-sunken' : ''}`} onDragOver={(e) => { if (dragging) e.preventDefault(); }} onDrop={() => drop(day, id)}>
                        <div className="flex min-h-14 flex-col gap-1">
                          {shifts.filter((s) => s.day === day && (s.staff ?? '') === id).map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              draggable
                              onDragStart={() => setDragging(s.id)}
                              onDragEnd={() => setDragging(null)}
                              onClick={() => edit(s)}
                              aria-label={shiftLabel(s, `${short(s.start)}–${short(s.end)}`)}
                              className={`press min-h-10 rounded-lg border-2 px-1.5 py-1 text-left font-mono text-xs tabular-nums ${shiftTone(s)}`}
                            >
                              {short(s.start)}–{short(s.end)}
                            </button>
                          ))}
                          <button type="button" onClick={() => addAt(day, id)} aria-label={`Add a shift for ${p ? p.name : 'anyone'} on ${d}${p?.off?.includes(day) ? ', their day off' : ''}`} className="min-h-8 flex-1 rounded-lg text-muted hover:bg-sunken print:hidden">{p?.off?.includes(day) ? 'Off' : '+'}</button>
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-line bg-sunken">
                  <th scope="row" className="sticky left-0 z-10 bg-sunken p-3 text-left font-semibold">Cost</th>
                  {DAY_NAMES.map((d, day) => <td key={d} className="p-2 font-mono text-xs tabular-nums">{money(dayCost(shifts, staff, day))}</td>)}
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_auto] print:hidden">
            <section aria-labelledby="w-title" className="rounded-3xl border border-line bg-surface p-5">
              <h2 id="w-title" className="font-display text-xl font-extrabold">{!shifts.length ? 'Nothing planned for this week yet' : warnings.length ? `${warnings.length} to look at${unpublished ? ' before you publish' : ''}` : 'No problems found'}</h2>
              {!shifts.length && (
                <div className="mt-3 space-y-3 text-ui">
                  <p className="text-muted">{copyFrom ? 'Most weeks look like the one before. Copy it, then change what is different.' : 'Tap a + to add the first shift, or paste a spreadsheet.'}</p>
                  {copyFrom && <button type="button" onClick={copyLast} className="btn btn-primary min-h-11 px-5 text-ui">Copy {weekLabel(copyFrom)}</button>}
                </div>
              )}
              {shifts.length > 0 && warnings.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-ui">
                  {warnings.map((w) => (
                    <li key={w.kind + w.text} className="flex flex-wrap items-baseline gap-x-2"><span className="rounded-full bg-sunken px-2 py-0.5 text-xs font-bold">{WARN_LABEL[w.kind]}</span><span className="min-w-0 wrap-anywhere">{w.text}</span></li>
                  ))}
                </ul>
              )}
            </section>
            <div className="flex flex-col justify-center rounded-3xl bg-strong p-6 text-on-strong md:min-w-56">
              <p className="text-sm text-on-strong/80">Labour this week</p>
              <p className="font-display text-4xl font-extrabold tabular-nums text-honey">{money(weekCost(shifts, staff), 2)}</p>
            </div>
          </div>
        </div>

        {/* What a member of staff sees: only the published week */}
        <aside className="mx-auto w-full max-w-[300px] space-y-3 print:hidden">
          <label htmlFor="viewer" className="block text-sm font-semibold">See the phone of</label>
          <select id="viewer" value={viewer} onChange={(e) => setViewer(e.target.value)} className="min-h-11 w-full rounded-xl border border-line-strong bg-surface px-3">
            {staff.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <div className="rounded-[40px] border-[10px] border-ink bg-paper p-4 shadow-card">
            <div aria-hidden="true" className="mx-auto mb-3 h-4 w-20 rounded-full bg-ink" />
            <div className="min-h-80 space-y-2.5 wrap-anywhere">
              <p className="font-display text-lg font-extrabold">Hi {nameOf(viewer)}</p>
              <p className="text-xs text-muted">{weekLabel(week)}</p>
              {unpublished && <p className="rounded-xl bg-honey-soft px-3 py-2 text-xs font-semibold text-honey-ink">{published.length ? 'Your latest changes aren’t published yet, so staff still see this.' : 'This week isn’t published yet, so staff can’t see it.'}</p>}
              {myWeek.length === 0 && (published.length > 0 || !unpublished) && <p className="text-sm text-muted">No shifts this week.</p>}
              <ul className="space-y-1.5">
                {myWeek.map((s) => (
                  <li key={s.id} className="flex justify-between rounded-xl border-2 border-leaf bg-leaf-soft px-3 py-1.5 text-xs">
                    <span className="font-semibold">{DAY_NAMES[s.day]}</span><span className="font-mono tabular-nums">{clock(s.start)}–{clock(s.end)}</span>
                  </li>
                ))}
              </ul>
              <p className="font-mono text-xs tabular-nums text-muted">{hoursFor(published, viewer)}h this week</p>
              {openShifts.map((s) => (
                <div key={s.id} className="rounded-xl border-2 border-dashed border-coral p-2.5 text-xs">
                  <p className="font-bold">Open: {DAY_NAMES[s.day]} {clock(s.start)}–{clock(s.end)}</p>
                  {isBusy(published, viewer, s)
                    ? <p className="mt-1 text-muted">You&apos;re already working then.</p>
                    : <button type="button" onClick={() => take(s.id)} className="press mt-1.5 min-h-9 rounded-full bg-ink px-3 font-bold text-paper">Take this shift</button>}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <dialog ref={shiftDialog} aria-labelledby="sd-title" className="m-auto w-[min(92vw,420px)] rounded-3xl border border-line bg-surface p-6 text-ink backdrop:bg-black/50">
        {draft && (
          <form onSubmit={saveDraft} className="space-y-4">
            <h2 id="sd-title" className="font-display text-2xl font-extrabold">{draft.id ? 'Edit shift' : 'Add a shift'}</h2>
            <div className="grid gap-1.5">
              <label htmlFor="sd-who" className="font-semibold">Who</label>
              <select id="sd-who" value={draft.staff} onChange={(e) => setDraft({ ...draft, staff: e.target.value })} className="min-h-11 rounded-xl border border-line-strong bg-paper px-3">
                {staff.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                <option value="">Open shift (anyone can take it)</option>
              </select>
            </div>
            {!draft.id ? (
              <fieldset>
                <legend className="mb-1.5 font-semibold">Days</legend>
                <div className="grid grid-cols-7 gap-1">
                  {DAY_NAMES.map((d, i) => (
                    <label key={d} className="flex min-h-11 cursor-pointer flex-col items-center justify-center rounded-xl border border-line-strong bg-paper font-mono text-xs uppercase has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-honey">
                      <input type="checkbox" checked={draft.days.includes(i)} onChange={(e) => { setError(''); setDraft({ ...draft, days: e.target.checked ? [...draft.days, i].sort() : draft.days.filter((x) => x !== i) }); }} className="sr-only" />
                      {d}<span className="tabular-nums">{dateOf(week, i).getDate()}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : (
            <div className="grid gap-1.5">
              <label htmlFor="sd-day" className="font-semibold">Day</label>
              <select id="sd-day" value={draft.days[0]} onChange={(e) => setDraft({ ...draft, days: [Number(e.target.value)] })} className="min-h-11 rounded-xl border border-line-strong bg-paper px-3">
                {DAY_NAMES.map((d, i) => <option key={d} value={i}>{d} {dateOf(week, i).getDate()}</option>)}
              </select>
            </div>
            )}
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5"><label htmlFor="sd-start" className="font-semibold">Start</label><input id="sd-start" type="time" value={draft.start} onChange={(e) => setDraft({ ...draft, start: e.target.value })} className="min-h-11 w-full min-w-0 rounded-xl border border-line-strong bg-paper px-3" /></div>
              <div className="grid gap-1.5"><label htmlFor="sd-end" className="font-semibold">End</label><input id="sd-end" type="time" value={draft.end} onChange={(e) => setDraft({ ...draft, end: e.target.value })} className="min-h-11 w-full min-w-0 rounded-xl border border-line-strong bg-paper px-3" /></div>
            </div>
            {error && <p role="alert" className="text-sm font-semibold text-coral">{error}</p>}
            <div className="flex flex-wrap gap-2 pt-1">
              <button className="btn btn-primary min-h-11 px-5 text-ui">{draft.days.length > 1 ? `Add ${draft.days.length} shifts` : 'Save'}</button>
              <button type="button" onClick={() => shiftDialog.current?.close()} className="btn btn-secondary min-h-11 px-5 text-ui">Cancel</button>
              {draft.id && <button type="button" onClick={remove} className="ml-auto min-h-11 px-3 text-ui font-semibold text-coral underline underline-offset-2">Delete</button>}
            </div>
          </form>
        )}
      </dialog>

      <dialog ref={teamDialog} aria-labelledby="tm-title" className="m-auto max-h-[90dvh] w-[min(94vw,720px)] rounded-3xl border border-line bg-surface p-4 text-ink backdrop:bg-black/50 sm:p-6">
        {teamOpens > 0 && <TeamDialog key={teamOpens} dialog={teamDialog} staff={staff} onSave={(next) => update({ staff: next, weeks: openLeavers(weeks, next) }, 'Team saved.')} />}
      </dialog>

      <dialog ref={pasteDialog} aria-labelledby="pd-title" className="m-auto w-[min(92vw,620px)] rounded-3xl border border-line bg-surface p-6 text-ink backdrop:bg-black/50">
        <div className="space-y-4">
          <h2 id="pd-title" className="font-display text-2xl font-extrabold">Paste a spreadsheet</h2>
          <p className="text-ui text-muted">Copy your rota from Excel or Google Sheets and paste it here: a header row of days, then one person per row, with times like 7-15 or 07:00-15:00.</p>
          <label htmlFor="pd-text" className="sr-only">Your rota</label>
          <textarea
            id="pd-text"
            rows={7}
            value={pasteText}
            onChange={(e) => { setPasteText(e.target.value); setParsed(e.target.value.trim() ? parsePaste(e.target.value, staff) : null); }}
            className="w-full rounded-xl border border-line-strong bg-paper p-3 font-mono text-base"
          />
          <button type="button" onClick={() => { setPasteText(EXAMPLE_PASTE); setParsed(parsePaste(EXAMPLE_PASTE, staff)); }} className="min-h-11 text-ui font-semibold underline underline-offset-2">Use an example</button>
          {parsed && (
            <div className="space-y-2 rounded-2xl bg-sunken p-4 text-ui" role="status">
              <p className="font-semibold">Found {foundText(parsed)}.</p>
              {parsed.problems.length > 0 && (
                <ul className="space-y-1 text-coral">{parsed.problems.slice(0, 5).map((p) => <li key={p}>{p}</li>)}</ul>
              )}
              {parsed.problems.length > 5 && <p className="text-muted">and {parsed.problems.length - 5} more.</p>}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={importPaste} disabled={!parsed?.shifts.length} className="btn btn-primary min-h-11 px-5 text-ui disabled:opacity-50">Replace this week</button>
            <button type="button" onClick={() => pasteDialog.current?.close()} className="btn btn-secondary min-h-11 px-5 text-ui">Cancel</button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

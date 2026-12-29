// The /try rota builder's logic, kept apart from the UI so it can be tested

export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const OPENING: [number, number] = [7, 20]; // the example café's hours, every day
export const MIN_REST = 11; // hours between one day's finish and the next day's start

export type Staff = { id: string; name: string; role: string; rate: number; contract: number; off?: number[] }; // off: days they never work, 0 = Monday
// staff null = an open shift, waiting for someone to take it. Times are decimal hours (7.5 = 07:30).
export type BShift = { id: string; day: number; start: number; end: number; staff: string | null };
export type Warning = { kind: 'over' | 'rest' | 'clash' | 'off' | 'gap' | 'open'; text: string; shifts: string[] };

export const newId = () => Math.random().toString(36).slice(2, 10);
export const clock = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
export const short = (h: number) => (h % 1 ? clock(h) : String(h).padStart(2, '0'));
const round = (n: number) => Math.round(n * 100) / 100; // 07:10 is 7.1666…, and nobody wants to read that
export const length = (s: BShift) => round(s.end - s.start);

export const STARTER_STAFF: Staff[] = [
  { id: 'ana', name: 'Ana', role: 'Supervisor', rate: 14.5, contract: 42 },
  { id: 'sam', name: 'Sam', role: 'Barista', rate: 13, contract: 30 },
  { id: 'joe', name: 'Joe', role: 'Kitchen', rate: 13.5, contract: 30 },
  { id: 'chloe', name: 'Chloe', role: 'Barista', rate: 13, contract: 30 },
  { id: 'mia', name: 'Mia', role: 'Kitchen', rate: 13.25, contract: 20 },
];

// A believable week with one of each problem in it, so the warnings have something to say on first load
const week = (rows: [string | null, number, number, number][]): BShift[] =>
  rows.map(([staff, day, start, end], i) => ({ id: `s${i}`, day, start, end, staff }));
export const STARTER_SHIFTS: BShift[] = week([
  ['ana', 0, 7, 15], ['sam', 0, 12, 20], ['joe', 0, 7, 13],
  ['ana', 1, 7, 15], ['sam', 1, 12, 20], ['mia', 1, 8, 14],
  ['ana', 2, 7, 16], ['chloe', 2, 10, 16], ['joe', 2, 7, 13],
  ['ana', 3, 7, 15], ['sam', 3, 12, 20], ['mia', 3, 8, 14],
  ['ana', 4, 7, 15], ['chloe', 4, 12, 20], ['joe', 4, 13, 20],
  ['joe', 5, 6, 13], ['sam', 5, 8, 16], ['chloe', 5, 14, 20],
  ['mia', 6, 7, 14], [null, 6, 9, 14], ['chloe', 6, 13.5, 20],
]);

export const hoursFor = (shifts: BShift[], id: string) =>
  round(shifts.filter((s) => s.staff === id).reduce((sum, s) => sum + s.end - s.start, 0));

const rateOf = (staff: Staff[], id: string | null) => staff.find((p) => p.id === id)?.rate ?? 0;
export const dayCost = (shifts: BShift[], staff: Staff[], day: number) =>
  shifts.filter((s) => s.day === day).reduce((sum, s) => sum + length(s) * rateOf(staff, s.staff), 0);
export const weekCost = (shifts: BShift[], staff: Staff[]) =>
  DAY_NAMES.reduce((sum, _, d) => sum + dayCost(shifts, staff, d), 0);

const byTime = (a: BShift, b: BShift) => a.day - b.day || a.start - b.start;
const label = (s: BShift) => `${DAY_NAMES[(s.day + 7) % 7]} ${clock(s.start)}–${clock(s.end)}`;

// Can this person take the shift, or are they already working then?
export const isBusy = (shifts: BShift[], id: string, wanted: BShift) =>
  shifts.some((s) => s.staff === id && s.day === wanted.day && s.start < wanted.end && wanted.start < s.end);

// Times nobody is on shift during opening hours, for one day. Open shifts don't count as cover.
export function gapsOn(shifts: BShift[], day: number, [open, close] = OPENING): [number, number][] {
  const gaps: [number, number][] = [];
  let covered = open;
  for (const s of shifts.filter((x) => x.day === day && x.staff).sort(byTime)) {
    if (s.start > covered) gaps.push([covered, Math.min(s.start, close)]);
    covered = Math.max(covered, s.end);
    if (covered >= close) return gaps;
  }
  if (covered < close) gaps.push([covered, close]);
  return gaps;
}

// lastWeek is only read for its Sunday, to check the rest before this Monday
export function checkRota(shifts: BShift[], staff: Staff[], lastWeek: BShift[] = []): Warning[] {
  const out: Warning[] = [];
  for (const p of staff) {
    const mine = shifts.filter((s) => s.staff === p.id).sort(byTime);
    const total = hoursFor(shifts, p.id);
    if (total > p.contract) out.push({ kind: 'over', text: `${p.name} is on ${total}h, over a ${p.contract}h contract`, shifts: mine.map((s) => s.id) });
    for (const s of mine.filter((x) => p.off?.includes(x.day))) out.push({ kind: 'off', text: `${p.name} has ${DAY_NAMES[s.day]} off, but is on ${clock(s.start)}–${clock(s.end)}`, shifts: [s.id] });
    // Each shift is compared with the one that finished last before it, so a long shift can't hide a later overlap
    const sunday = lastWeek.filter((s) => s.staff === p.id && s.day === 6).sort((a, b) => b.end - a.end)[0];
    let last: BShift | undefined = sunday && { ...sunday, day: -1 };
    for (const s of mine) {
      if (last?.day === s.day && s.start < last.end) {
        out.push({ kind: 'clash', text: `${p.name} is booked twice: ${label(last)} and ${clock(s.start)}–${clock(s.end)}`, shifts: [last.id, s.id] });
      } else if (last && last.day !== s.day) {
        const rest = round((s.day - last.day) * 24 + s.start - last.end);
        if (rest < MIN_REST) out.push({ kind: 'rest', text: `${p.name} has ${rest}h rest between ${label(last)} and ${label(s)}`, shifts: [last.id, s.id] });
      }
      if (!last || last.day !== s.day || s.end > last.end) last = s;
    }
  }
  DAY_NAMES.forEach((name, d) => gapsOn(shifts, d).forEach(([from, to]) => {
    out.push({ kind: 'gap', text: `${name} ${clock(from)}–${clock(to)} has nobody on`, shifts: [] });
  }));
  for (const s of shifts.filter((x) => !x.staff).sort(byTime)) out.push({ kind: 'open', text: `${label(s)} is still open`, shifts: [s.id] });
  return out;
}

// ---------- CSV export ----------

// Quotes where needed, and stops a pasted name like "=SUM(A1)" running as a formula in a spreadsheet
export const csvCell = (v: string | number) => {
  const s = /^[=+\-@\t\r]/.test(String(v)) && typeof v === 'string' ? `'${v}` : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

// week is the date of its Monday
export function toCsv(shifts: BShift[], staff: Staff[], week: string) {
  const [y, m, d] = week.split('-').map(Number);
  const date = (day: number) => new Date(Date.UTC(y, m - 1, d + day)).toISOString().slice(0, 10);
  const rows: (string | number)[][] = [['Name', 'Role', 'Date', 'Day', 'Start', 'End', 'Hours', 'Rate', 'Pay']];
  for (const p of staff) {
    for (const s of shifts.filter((x) => x.staff === p.id).sort(byTime)) {
      rows.push([p.name, p.role, date(s.day), DAY_NAMES[s.day], clock(s.start), clock(s.end), length(s), p.rate.toFixed(2), (length(s) * p.rate).toFixed(2)]);
    }
  }
  return rows.map((r) => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

// ---------- Pasting from a spreadsheet ----------

const DAY_LOOKUP: Record<string, number> = { mon: 0, tue: 1, tues: 1, wed: 2, thu: 3, thur: 3, thurs: 3, fri: 4, sat: 5, sun: 6, monday: 0, tuesday: 1, wednesday: 2, thursday: 3, friday: 4, saturday: 5, sunday: 6 };
// "Mon", "Monday:", and with a date: "Mon 28", "Mon 28/12", "Monday, 28 Dec", "28/12 Mon"
const DAY = /^(?:\d[\d./-]* )?([a-z]+)[.:,]?(?: ?\(?\d[\d./-]*(?:st|nd|rd|th)?\)?(?: [a-z]+\.?)?)?$/;
const dayIndex = (cell: string): number | undefined => DAY_LOOKUP[cell.trim().toLowerCase().match(DAY)?.[1] ?? ''];
const OFF = /^(|off|-|–|—|x|rest|hol|holiday)$/i;
const RANGE = /^(\d{1,2})(?:[:.]?([0-5]\d))?\s*(am|pm)?\s*(?:-|–|—|to)\s*(\d{1,2})(?:[:.]?([0-5]\d))?\s*(am|pm)?$/i;

const to24 = (h: number, min: string | undefined, ampm: string | undefined) => {
  const m = ampm?.toLowerCase();
  const hour = m === 'pm' && h < 12 ? h + 12 : m === 'am' && h === 12 ? 0 : h;
  return hour + Number(min ?? 0) / 60;
};

// "07:00-15:00", "0700-1500", "7-15", "7am-3pm", "7.30 to 15". "9-5" and "9am-5" read as 09:00–17:00 and "1-5pm" as 13:00–17:00. Overnight shifts aren't supported.
export function parseRange(text: string): [number, number] | null {
  const m = text.trim().replace(/midnight$/i, '12am').match(RANGE);
  if (!m) return null;
  let start = to24(Number(m[1]), m[2], m[3]);
  let end = to24(Number(m[4]), m[5], m[6]);
  if (end === 0) end = 24; // midnight at the end of the day
  if (end <= start && !m[6] && end <= 12) end += 12;
  if (!m[3] && m[6]?.toLowerCase() === 'pm' && start + 12 < end) start += 12;
  return start < 24 && end <= 24 && end > start ? [start, end] : null;
}

export type Parsed = { staff: Staff[]; shifts: BShift[]; problems: string[] };

// Commas inside quotes belong to the cell, and a doubled quote is a real one. The ' that toCsv puts before a formula comes off again.
function csvLine(line: string) {
  const cells = [...`,${line}`.matchAll(/,(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => m[1]?.replaceAll('""', '"') ?? m[2]);
  return cells.map((c) => c.replace(/^'(?=[=+\-@])/, ''));
}

// Three layouts: a grid (a header row of days, one person per row), a list with a header (what Download CSV makes),
// or a plain list (name, day, times). Tabs come from Excel and Sheets; commas from a CSV. People we already know keep their role and rate.
export function parsePaste(text: string, known: Staff[]): Parsed {
  const lines = text.split(/\r?\n/).map((l) => (l.includes('\t') ? l.split('\t') : csvLine(l)).map((c) => c.trim()));
  const staff: Staff[] = [];
  const shifts: BShift[] = [];
  const problems: string[] = [];
  const person = (name: string, role = 'Staff', rate = 13) => {
    const key = name.toLowerCase();
    let p = staff.find((x) => x.name.toLowerCase() === key);
    if (!p) {
      p = known.find((x) => x.name.toLowerCase() === key) ?? { id: newId(), name, role, rate, contract: 40 };
      staff.push(p);
    }
    return p;
  };
  const add = (who: Staff, day: number, cell: string, where: string) => {
    for (const part of cell.split(/[/;&]/)) {
      const range = parseRange(part);
      if (range) shifts.push({ id: newId(), day, start: range[0], end: range[1], staff: who.id });
      else problems.push(`${where}: couldn't read "${part.trim()}"`);
    }
  };

  const columns = lines[0].map((c) => c.toLowerCase());
  const col = Object.fromEntries(['name', 'role', 'day', 'start', 'end', 'rate'].map((c) => [c, columns.indexOf(c)]));
  if (['name', 'day', 'start', 'end'].every((c) => col[c] !== -1)) {
    lines.slice(1).forEach((cells, i) => {
      if (cells.every((c) => !c)) return;
      const day = dayIndex(cells[col.day] ?? '');
      if (!cells[col.name] || day === undefined) return void problems.push(`Row ${i + 2}: expected a name and a day`);
      const who = person(cells[col.name], cells[col.role] || undefined, Number(cells[col.rate]) || undefined);
      add(who, day, `${cells[col.start]}-${cells[col.end]}`, `Row ${i + 2}`);
    });
    return { staff, shifts, problems };
  }

  const headerAt = lines.findIndex((cells) => cells.filter((c) => dayIndex(c) !== undefined).length >= 2);
  if (headerAt !== -1) {
    const header = lines[headerAt];
    const nameCol = header.findIndex((c) => dayIndex(c) === undefined);
    lines.slice(headerAt + 1).forEach((cells, i) => {
      if (cells.every((c) => !c)) return;
      const name = cells[nameCol === -1 ? 0 : nameCol];
      const row = headerAt + i + 2;
      if (!name) return void problems.push(`Row ${row}: no name`);
      const who = person(name);
      header.forEach((h, col) => {
        const day = dayIndex(h);
        if (day === undefined) return;
        const cell = cells[col] ?? '';
        if (!OFF.test(cell)) add(who, day, cell, `Row ${row}, ${DAY_NAMES[day]}`);
      });
    });
  } else {
    lines.forEach((cells, i) => {
      if (cells.every((c) => !c)) return;
      const day = dayIndex(cells[1] ?? '');
      if (!cells[0] || day === undefined) return void problems.push(`Row ${i + 1}: expected a name, a day and times`);
      add(person(cells[0]), day, cells.slice(2).filter(Boolean).join('-'), `Row ${i + 1}`);
    });
  }
  return { staff, shifts, problems };
}

export const EXAMPLE_PASTE = ['Name\tMon\tTue\tWed\tThu\tFri\tSat\tSun', 'Ana\t7-15\t7-15\t\t7-15\t7-15\toff\toff', 'Sam\t12-20\t12-20\t12-20\t\t\t8-16\t8-16', 'Tom\t\t\t7am-3pm\t12-20\t12-20\t12-20\t12-20', 'Lena\t\t\t\tbanana\t\t\t'].join('\n');

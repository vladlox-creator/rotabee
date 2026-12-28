// Weeks on the /try rota builder: dates, copying a week, and reading what this browser saved

import { STARTER_SHIFTS, STARTER_STAFF, newId, type BShift, type Staff } from './builder.ts';

export type Week = { shifts: BShift[]; published: BShift[] };
// weeks are keyed by their Monday, like 2026-12-28
export type Saved = { staff: Staff[]; weeks: Record<string, Week>; business: string };

export const EMPTY_WEEK: Week = { shifts: [], published: [] };

const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const mondayOf = (d: Date) => key(new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)));
// Counts in calendar days, so the weeks when the clocks change work too
export const dateOf = (week: string, day: number) => {
  const [y, m, d] = week.split('-').map(Number);
  return new Date(y, m - 1, d + day);
};
export const moveWeek = (week: string, by: number) => key(dateOf(week, by * 7));

const short = (d: Date, year = false) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(year && { year: 'numeric' }) });
export const weekLabel = (week: string) => `${short(dateOf(week, 0))} – ${short(dateOf(week, 6), true)}`;

// The newest earlier week with shifts in it: usually last week, but a holiday week may sit empty in between
export const lastPlanned = (weeks: Record<string, Week>, week: string) =>
  Object.keys(weeks).filter((k) => k < week && weeks[k].shifts.length).sort().at(-1);

// Copies need their own ids. Shifts of people who have left the team become open shifts.
export const copyShifts = (shifts: BShift[], staff: Staff[]): BShift[] =>
  shifts.map((s) => ({ ...s, id: newId(), staff: staff.some((p) => p.id === s.staff) ? s.staff : null }));

// After the team changes, shifts of anyone who left become open, in every week
export const openLeavers = (weeks: Record<string, Week>, staff: Staff[]): Record<string, Week> => {
  const open = (list: BShift[]) => list.map((s) => (staff.some((p) => p.id === s.staff) ? s : { ...s, staff: null }));
  return Object.fromEntries(Object.entries(weeks).map(([k, w]) => [k, { shifts: open(w.shifts), published: open(w.published) }]));
};

export const freshStart = (week: string): Saved => ({
  staff: STARTER_STAFF, weeks: { [week]: { shifts: STARTER_SHIFTS, published: STARTER_SHIFTS } }, business: '',
});

const isShift = (s: BShift) => typeof s?.id === 'string' && s.day >= 0 && s.day <= 6 && s.start >= 0 && s.end > s.start && (s.staff === null || typeof s.staff === 'string');
const isStaff = (p: Staff) => typeof p?.id === 'string' && typeof p.name === 'string' && typeof p.role === 'string' && Number.isFinite(p.rate) && Number.isFinite(p.contract) && (p.off === undefined || Array.isArray(p.off));
const isWeek = (w: Week) => Array.isArray(w?.shifts) && w.shifts.every(isShift) && Array.isArray(w.published) && w.published.every(isShift);

// Saved data can be damaged or from an older version, and one bad value must not break the page on every visit
export function readSaved(text: string | null, week: string): Saved {
  const fresh = freshStart(week);
  let data;
  try {
    data = JSON.parse(text ?? 'null');
  } catch {
    return fresh;
  }
  if (!data || typeof data !== 'object') return fresh;
  const business = typeof data.business === 'string' ? data.business : '';
  // Before weeks had dates there was only one, kept at the top level
  const weeks = data.weeks ?? { [week]: { shifts: data.shifts, published: data.published } };
  const good = Array.isArray(data.staff) && data.staff.length > 0 && data.staff.every(isStaff)
    && typeof weeks === 'object' && Object.values(weeks as Record<string, Week>).every(isWeek);
  return good ? { staff: data.staff, weeks, business } : { ...fresh, business };
}

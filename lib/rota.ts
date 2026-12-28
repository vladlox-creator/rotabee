// The mini rota on the home page: a week of shifts shared by two staff members

export type Person = { name: string; rate: number };
export type Shift = { id: string; day: number; start: number; end: number; who: number };

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const PEOPLE: Person[] = [
  { name: 'Ana', rate: 14.5 },
  { name: 'Sam', rate: 13 },
];

export const SHIFTS: Shift[] = [
  { id: 'mon', day: 0, start: 7, end: 15, who: 0 },
  { id: 'tue', day: 1, start: 7, end: 15, who: 0 },
  { id: 'wed', day: 2, start: 11, end: 19, who: 1 },
  { id: 'thu', day: 3, start: 7, end: 13, who: 0 },
  { id: 'fri', day: 4, start: 11, end: 19, who: 1 },
  { id: 'sat', day: 5, start: 8, end: 16, who: 0 },
  { id: 'sun', day: 6, start: 9, end: 15, who: 1 },
];

export const hours = (shifts: Shift[], who: number) =>
  shifts.filter((s) => s.who === who).reduce((sum, s) => sum + s.end - s.start, 0);

export const weekCost = (shifts: Shift[], people: Person[]) =>
  people.reduce((sum, p, i) => sum + hours(shifts, i) * p.rate, 0);

export const moveShift = (shifts: Shift[], id: string, who: number) =>
  shifts.map((s) => (s.id === id ? { ...s, who } : s));

export const pad = (h: number) => `${String(h).padStart(2, '0')}:00`;

// Shifts whose owner differs from the starting rota, for the "moved" highlight
export const movedIds = (start: Shift[], now: Shift[]) =>
  new Set(now.filter((s) => start.find((o) => o.id === s.id)?.who !== s.who).map((s) => s.id));

export const CONTRACT_HOURS = 32;

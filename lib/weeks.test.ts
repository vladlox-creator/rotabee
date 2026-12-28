// Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STARTER_SHIFTS, STARTER_STAFF, checkRota, toCsv, type BShift, type Staff } from './builder.ts';
import { copyShifts, dateOf, freshStart, lastPlanned, mondayOf, moveWeek, openLeavers, readSaved, weekLabel } from './weeks.ts';

const WEEK = '2026-12-28';
const P: Staff[] = [{ id: 'a', name: 'Ana', role: 'Bar', rate: 10, contract: 40 }];
const shift = (day: number, start: number, end: number, staff: string | null = 'a'): BShift => ({ id: `${day}-${start}`, day, start, end, staff });

test('a week starts on Monday, and is known by that date', () => {
  assert.equal(mondayOf(new Date(2026, 11, 28)), WEEK); // a Monday
  assert.equal(mondayOf(new Date(2027, 0, 3)), WEEK); // the Sunday after, in the next year
  assert.equal(moveWeek(WEEK, 1), '2027-01-04');
  assert.equal(moveWeek('2026-03-23', 1), '2026-03-30'); // the clocks change in between
  assert.equal(dateOf(WEEK, 6).getDate(), 3);
  assert.equal(weekLabel(WEEK), '28 Dec – 3 Jan 2027');
});

test('copying uses the newest earlier week that has shifts', () => {
  const planned = { shifts: STARTER_SHIFTS, published: [] };
  const weeks = { '2026-12-07': planned, '2026-12-14': planned, '2026-12-21': { shifts: [], published: [] }, '2027-01-04': planned };
  assert.equal(lastPlanned(weeks, WEEK), '2026-12-14');
  assert.equal(lastPlanned(weeks, '2026-12-07'), undefined);
});

test('a copied week has new ids, and shifts of people who left are open', () => {
  const copy = copyShifts([shift(0, 8, 12), shift(1, 8, 12, 'gone')], P);
  assert.deepEqual(copy.map((s) => s.staff), ['a', null]);
  assert.ok(copy.every((s, i) => s.id !== `${i}-8`));
});

test('removing someone opens their shifts in every week', () => {
  const weeks = { [WEEK]: { shifts: [shift(0, 8, 12), shift(1, 8, 12, 'gone')], published: [shift(1, 8, 12, 'gone')] } };
  const after = openLeavers(weeks, P)[WEEK];
  assert.deepEqual(after.shifts.map((s) => s.staff), ['a', null]);
  assert.deepEqual(after.published.map((s) => s.staff), [null]);
});

test('short rest is caught between Sunday and the next Monday', () => {
  const rest = (sunday: BShift[]) => checkRota([shift(0, 7, 12)], P, sunday).filter((w) => w.kind !== 'gap').map((w) => w.text);
  assert.deepEqual(rest([shift(6, 14, 22)]), ['Ana has 9h rest between Sun 14:00–22:00 and Mon 07:00–12:00']);
  assert.deepEqual(rest([shift(6, 8, 12), shift(5, 14, 23)]), []);
});

test('the CSV has a date for payroll', () => {
  assert.match(toCsv([shift(6, 8, 12)], P, WEEK), /Ana,Bar,2027-01-03,Sun,08:00,12:00,4,/);
});

test('damaged saved data falls back to the example, and the old format still opens', () => {
  const fresh = freshStart(WEEK);
  for (const bad of [null, '', '{', '[]', '7', '{"staff":[],"weeks":{}}', '{"shifts":null}', JSON.stringify({ staff: P, weeks: { [WEEK]: { shifts: [{ id: 1 }], published: [] } } })]) {
    assert.deepEqual(readSaved(bad, WEEK), fresh, String(bad));
  }
  const old = { staff: STARTER_STAFF, shifts: [shift(0, 8, 12, 'ana')], published: [], business: 'Bean There' };
  assert.deepEqual(readSaved(JSON.stringify(old), WEEK), { staff: STARTER_STAFF, weeks: { [WEEK]: { shifts: old.shifts, published: [] } }, business: 'Bean There' });
  const now = { staff: P, weeks: { [WEEK]: { shifts: [shift(0, 8, 12)], published: [] } }, business: '' };
  assert.deepEqual(readSaved(JSON.stringify(now), WEEK), now);
});

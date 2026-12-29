// Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STARTER_SHIFTS, STARTER_STAFF, checkRota, csvCell, dayCost, gapsOn, hoursFor, isBusy, parsePaste, parseRange, toCsv, weekCost, type BShift, type Staff } from './builder.ts';

const P: Staff[] = [{ id: 'a', name: 'Ana', role: 'Bar', rate: 10, contract: 10 }];
const shift = (day: number, start: number, end: number, staff: string | null = 'a', id = `${day}-${start}`): BShift => ({ id, day, start, end, staff });
const kinds = (s: BShift[]) => checkRota(s, P).filter((w) => w.kind !== 'gap').map((w) => w.kind);

test('cost and hours skip open shifts', () => {
  const s = [shift(0, 8, 12), shift(0, 12, 14, null)];
  assert.equal(hoursFor(s, 'a'), 4);
  assert.equal(dayCost(s, P, 0), 40);
  assert.equal(weekCost(s, P), 40);
});

test('odd minutes still give short numbers', () => {
  const s = [shift(0, 7 + 10 / 60, 12), shift(1, 7 + 10 / 60, 12)];
  assert.equal(hoursFor(s, 'a'), 9.67);
  assert.match(toCsv(s, P, '2026-12-28'), /07:10,12:00,4.83,/);
});

test('warnings: overtime, short rest, double booking, open', () => {
  assert.deepEqual(kinds([shift(0, 8, 16), shift(1, 8, 12)]), ['over']);
  assert.deepEqual(kinds([shift(0, 16, 20), shift(1, 6, 10)]), ['rest']); // 10h rest
  assert.deepEqual(kinds([shift(0, 16, 20), shift(1, 7, 11)]), []); // exactly 11h is fine
  assert.deepEqual(kinds([shift(0, 8, 12), shift(0, 11, 13)]), ['clash']);
  assert.deepEqual(kinds([shift(0, 8, 10), shift(0, 14, 16)]), []); // split shift, same day
  assert.deepEqual(kinds([shift(0, 7, 20), shift(0, 8, 10), shift(0, 12, 14)]), ['over', 'clash', 'clash']); // a long shift overlapping two others
  assert.deepEqual(kinds([shift(0, 15, 22), shift(0, 16, 17), shift(1, 7, 8)]), ['clash', 'rest']); // rest counts from the latest finish
  assert.deepEqual(kinds([shift(3, 8, 12, null)]), ['open']);
});

test('a shift on a day off is a warning', () => {
  const team = [{ ...P[0], off: [6] }];
  const off = (s: BShift[]) => checkRota(s, team).filter((w) => w.kind === 'off').map((w) => w.text);
  assert.deepEqual(off([shift(6, 8, 12), shift(5, 8, 12)]), ['Ana has Sun off, but is on 08:00–12:00']);
});

test('nobody can take an open shift while they are working', () => {
  const mine = [shift(0, 8, 12)];
  assert.equal(isBusy(mine, 'a', shift(0, 11, 15, null)), true);
  assert.equal(isBusy(mine, 'a', shift(0, 12, 15, null)), false); // straight after is fine
  assert.equal(isBusy(mine, 'a', shift(1, 8, 12, null)), false);
  assert.equal(isBusy(mine, 'b', shift(0, 8, 12, null)), false);
});

test('gaps only count staffed shifts inside opening hours', () => {
  assert.deepEqual(gapsOn([], 0, [7, 20]), [[7, 20]]);
  assert.deepEqual(gapsOn([shift(0, 7, 12), shift(0, 14, 20)], 0, [7, 20]), [[12, 14]]);
  assert.deepEqual(gapsOn([shift(0, 6, 22)], 0, [7, 20]), []);
  assert.deepEqual(gapsOn([shift(0, 7, 12, null)], 0, [7, 20]), [[7, 20]]);
});

test('the starter week shows one of each problem', () => {
  const w = checkRota(STARTER_SHIFTS, STARTER_STAFF);
  assert.deepEqual(w.map((x) => x.kind).sort(), ['gap', 'open', 'over', 'rest']);
});

test('reading times', () => {
  assert.deepEqual(parseRange('07:00-15:00'), [7, 15]);
  assert.deepEqual(parseRange('7–15'), [7, 15]);
  assert.deepEqual(parseRange('7am-3pm'), [7, 15]);
  assert.deepEqual(parseRange('7.30 to 15'), [7.5, 15]);
  assert.deepEqual(parseRange('9-5'), [9, 17]);
  assert.deepEqual(parseRange('9-5pm'), [9, 17]);
  assert.deepEqual(parseRange('1-5pm'), [13, 17]); // not one in the morning
  assert.deepEqual(parseRange('9am-5'), [9, 17]);
  assert.deepEqual(parseRange('4pm-8'), [16, 20]);
  assert.deepEqual(parseRange('0700-1530'), [7, 15.5]);
  assert.equal(parseRange('9pm-5'), null); // overnight
  for (const text of ['4pm-12am', '4pm-midnight', '16:00-00:00', '16-24']) assert.deepEqual(parseRange(text), [16, 24], text);
  assert.equal(parseRange('7:75-9'), null);
  assert.deepEqual(parseRange('12pm-1pm'), [12, 13]);
  assert.equal(parseRange('22-6'), null); // overnight
  assert.equal(parseRange('15-14:00pm'), null);
  assert.equal(parseRange('banana'), null);
});

test('pasting a grid: known people keep their rate, bad cells are flagged', () => {
  const r = parsePaste('Name\tMon\tTue\nAna\t7-15\toff\nTom\tbanana\t8-12 / 14-18\n\n', P);
  assert.deepEqual(r.staff.map((s) => [s.name, s.rate]), [['Ana', 10], ['Tom', 13]]);
  assert.equal(r.staff[0].id, 'a');
  assert.deepEqual(r.shifts.map((s) => [s.day, s.start, s.end]), [[0, 7, 15], [1, 8, 12], [1, 14, 18]]);
  assert.deepEqual(r.problems, ['Row 3, Mon: couldn\'t read "banana"']);
});

test('days with dates in the header', () => {
  for (const [mon, tue] of [['Mon 28', 'Tue 29'], ['Mon 28/12', 'Tue 29/12'], ['Monday, 28 Dec', 'Tuesday, 29 Dec'], ['28/12 Mon', '29/12 Tue'], ['Mon 28th', 'Tue (29)']]) {
    const r = parsePaste(`Name\t${mon}\t${tue}\nAna\t7-15\t\nSun Li\t\t8-12`, P);
    assert.deepEqual(r.problems, [], mon);
    assert.deepEqual(r.shifts.map((s) => [s.day, s.start, s.end]), [[0, 7, 15], [1, 8, 12]], mon);
    assert.deepEqual(r.staff.map((p) => p.name), ['Ana', 'Sun Li']);
  }
});

test('a CSV grid with an empty corner and empty cells', () => {
  const r = parsePaste(',Mon,Tue,Wed\nAna,7-15,,8-12', P);
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.shifts.map((s) => [s.day, s.start, s.end]), [[0, 7, 15], [2, 8, 12]]);
});

test('pasting a list, from CSV', () => {
  const r = parsePaste('Ana,Monday,07:00,15:00\nAna,Funday,07:00,15:00', P);
  assert.deepEqual(r.shifts.map((s) => [s.day, s.start, s.end]), [[0, 7, 15]]);
  assert.equal(r.problems.length, 1);
});

test('a downloaded CSV can be pasted back in', () => {
  const team: Staff[] = [{ id: 'x', name: "O'Neil, Jo", role: 'Chef', rate: 12.5, contract: 40 }, { id: 'y', name: '=Eve "E"', role: 'Bar', rate: 11, contract: 40 }];
  const r = parsePaste(toCsv([shift(0, 8, 12, 'x'), shift(6, 9.5, 17, 'y')], team, '2026-12-28'), []);
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.staff.map((s) => [s.name, s.role, s.rate]), [["O'Neil, Jo", 'Chef', 12.5], ['=Eve "E"', 'Bar', 11]]);
  assert.deepEqual(r.shifts.map((s) => [s.day, s.start, s.end]), [[0, 8, 12], [6, 9.5, 17]]);
});

test('CSV: payroll rows, quoting, no formula injection', () => {
  assert.equal(toCsv([shift(0, 8, 12), shift(0, 12, 14, null)], P, '2026-12-28'), 'Name,Role,Date,Day,Start,End,Hours,Rate,Pay\r\nAna,Bar,2026-12-28,Mon,08:00,12:00,4,10.00,40.00\r\n');
  assert.equal(csvCell('O"Neil, Jo'), '"O""Neil, Jo"');
  assert.equal(csvCell('=SUM(A1)'), "'=SUM(A1)");
  assert.equal(csvCell(4), '4');
});

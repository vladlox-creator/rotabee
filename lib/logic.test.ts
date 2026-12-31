// Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { SHIFTS, PEOPLE, hours, weekCost, moveShift, movedIds } from './rota.ts';
import { verifyStripeSignature } from './stripe.ts';
import { checkContact } from './contact.ts';
import { money } from './money.ts';

test('moving a shift moves its hours and cost', () => {
  assert.equal(hours(SHIFTS, 0), 30);
  assert.equal(hours(SHIFTS, 1), 22);
  const moved = moveShift(SHIFTS, 'mon', 1);
  assert.equal(hours(moved, 0), 22);
  assert.equal(hours(moved, 1), 30);
  assert.equal(weekCost(moved, PEOPLE), 22 * 14.5 + 30 * 13);
});

test('stripe signature: valid, tampered, expired', () => {
  const secret = 'whsec_test';
  const body = '{"type":"checkout.session.completed"}';
  const t = 1_800_000_000;
  const sig = createHmac('sha256', secret).update(`${t}.${body}`).digest('hex');
  assert.equal(verifyStripeSignature(body, `t=${t},v1=${sig}`, secret, t), true);
  assert.equal(verifyStripeSignature(body + ' ', `t=${t},v1=${sig}`, secret, t), false);
  assert.equal(verifyStripeSignature(body, `t=${t},v1=${sig}`, secret, t + 301), false);
  assert.equal(verifyStripeSignature(body, 'garbage', secret, t), false);
});

test('contact form checks', () => {
  const ok = { name: 'Maya', email: 'maya@cafe.com', business: 'Café', message: 'We have 6 staff.' };
  assert.deepEqual(checkContact(ok), {});
  assert.ok(checkContact({ ...ok, email: 'maya@' }).email);
  assert.ok(checkContact({ ...ok, name: ' ' }).name);
  assert.ok(checkContact({ ...ok, message: 'hi' }).message);
  const long = 'a'.repeat(201);
  assert.deepEqual(Object.keys(checkContact({ ...ok, name: long, email: `${long}@cafe.com`, business: long })), ['name', 'email', 'business']);
});

test('rota: moved shifts are tracked and moving back clears them', () => {
  const once = moveShift(SHIFTS, 'wed', 0);
  assert.deepEqual([...movedIds(SHIFTS, once)], ['wed']);
  assert.equal(weekCost(once, PEOPLE) - weekCost(SHIFTS, PEOPLE), 8 * (14.5 - 13));
  assert.equal(movedIds(SHIFTS, moveShift(once, 'wed', 1)).size, 0);
});

test('money is in pounds', () => {
  assert.equal(money(1234), '£1,234');
  assert.equal(money(12, 2), '£12.00');
});

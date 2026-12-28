import { createHmac, timingSafeEqual } from 'node:crypto';

// Stripe's REST API is a couple of form-encoded calls, so no SDK.
// ponytail: plain fetch; switch to the `stripe` package if we need many more endpoints.

export async function createCheckoutSession(opts: {
  key: string;
  name: string;
  amount: number; // in pence, per month
  origin: string;
}): Promise<string> {
  const body = new URLSearchParams({
    mode: 'subscription',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'gbp',
    'line_items[0][price_data][unit_amount]': String(opts.amount),
    'line_items[0][price_data][recurring][interval]': 'month',
    'line_items[0][price_data][product_data][name]': `Rotabee ${opts.name}`,
    success_url: `${opts.origin}/pricing/success?session={CHECKOUT_SESSION_ID}`,
    cancel_url: `${opts.origin}/pricing/cancelled`,
  });
  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${opts.key}` },
    body,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message ?? 'Stripe error');
  return data.url;
}

// Checks the Stripe-Signature header: "t=<timestamp>,v1=<hmac>"
export function verifyStripeSignature(payload: string, header: string, secret: string, now = Date.now() / 1000, tolerance = 300) {
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  const t = Number(parts.t);
  if (!t || !parts.v1 || Math.abs(now - t) > tolerance) return false;
  const expected = createHmac('sha256', secret).update(`${t}.${payload}`).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(parts.v1);
  return a.length === b.length && timingSafeEqual(a, b);
}

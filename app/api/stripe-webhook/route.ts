import { verifyStripeSignature } from '@/lib/stripe';

// Stripe calls this after a payment. For the demo we only verify and log it.
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const payload = await request.text();
  const signature = request.headers.get('stripe-signature') ?? '';
  if (!secret || !verifyStripeSignature(payload, signature, secret)) {
    return new Response('Bad signature', { status: 400 });
  }

  const event = JSON.parse(payload);
  if (event.type === 'checkout.session.completed') {
    const s = event.data.object;
    console.log(`New subscription: ${s.customer_details?.email ?? 'unknown'} paid ${s.amount_total / 100} ${s.currency}`);
  }
  return new Response('ok');
}

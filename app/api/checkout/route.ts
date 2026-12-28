import { createCheckoutSession } from '@/lib/stripe';
import { PLANS } from '@/lib/content';
import { LOCAL_MODE } from '@/lib/store';

// The pricing buttons post a plain form here, so checkout works without client JavaScript
export async function POST(request: Request) {
  const form = await request.formData();
  const plan = PLANS.find((p) => p.id === form.get('plan') && p.price !== null);
  // Behind the web server, request.url says localhost, so the public address comes first
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;
  const back = (path: string) => Response.redirect(`${origin}${path}`, 303);

  if (!plan) return back('/pricing');
  const key = process.env.STRIPE_SECRET_KEY;
  // No Stripe test key: on this computer use the built-in test checkout; hosted, say it isn't set up
  if (!key?.startsWith('sk_test_')) return back(LOCAL_MODE ? `/pricing/checkout/${plan.id}` : '/pricing/unavailable');

  try {
    const url = await createCheckoutSession({ key, name: plan.name, amount: plan.price! * 100, origin });
    return Response.redirect(url, 303);
  } catch (err) {
    console.error('Stripe checkout failed:', err);
    return back('/pricing/unavailable');
  }
}

'use server';

import { redirect } from 'next/navigation';
import { PLANS } from '@/lib/content';
import { money } from '@/lib/money';
import { addEntry, LOCAL_MODE } from '@/lib/store';

export async function startTestSubscription(form: FormData) {
  const plan = PLANS.find((p) => p.id === form.get('plan') && p.price !== null);
  const email = String(form.get('email') ?? '').trim();
  const business = String(form.get('business') ?? '').trim();
  // The inputs are `required`, so this only trips on hand-made requests
  if (!LOCAL_MODE || !plan || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !business) redirect('/pricing');

  await addEntry('subscriptions', { plan: plan.name, price: `${money(plan.price!)}/month`, email, business });
  redirect(`/pricing/success?business=${encodeURIComponent(business)}`);
}

'use server';

import { redirect } from 'next/navigation';
import { addEntry, LOCAL_MODE } from '@/lib/store';
import { planFor } from '@/lib/savings';

const count = (v: FormDataEntryValue | null, max: number) => Math.min(max, Math.max(1, Math.floor(Number(v)) || 1));

// There are no accounts in this demo: the trial just opens the builder under the business's name
export async function startTrial(form: FormData) {
  const business = String(form.get('business') ?? '').trim().slice(0, 60);
  if (!business) redirect('/start');
  const sites = count(form.get('sites'), 50);
  const staff = count(form.get('staff'), 500);
  if (LOCAL_MODE) await addEntry('trials', { plan: planFor(staff, sites).name, business, sites: String(sites), staff: String(staff) });
  redirect(`/try?business=${encodeURIComponent(business)}`);
}

'use server';

import { addEntry, LOCAL_MODE } from '@/lib/store';

export type BookingErrors = Partial<Record<'when' | 'name' | 'email' | 'form', string>>;
export type BookingState = { ok?: boolean; errors?: BookingErrors; when?: string; name?: string; values?: Record<string, string> };

// Checks every field at once so the visitor sees all problems together
export async function saveBooking(_prev: BookingState, form: FormData): Promise<BookingState> {
  const get = (k: string) => String(form.get(k) ?? '').trim();
  const values = Object.fromEntries(['when', 'name', 'email', 'business', 'staff', 'notes'].map((k) => [k, get(k)]));
  if (!LOCAL_MODE) return { errors: { form: 'Booking isn\'t available right now. Please use the contact form.' }, values };

  const errors: BookingErrors = {};
  if (!values.when) errors.when = 'Pick a free slot in the grid.';
  if (!values.name) errors.name = 'Please tell us your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter an email like maya@yourcafe.com.';
  if (Object.keys(errors).length) return { errors, values };

  await addEntry('bookings', values);
  return { ok: true, when: values.when, name: values.name };
}

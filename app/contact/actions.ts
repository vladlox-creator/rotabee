'use server';

import { headers } from 'next/headers';
import { checkContact, type ContactErrors } from '@/lib/contact';
import { SITE } from '@/lib/content';
import { addEntry, LOCAL_MODE } from '@/lib/store';

export type ContactState = { ok?: boolean; notEmailed?: boolean; inbox?: boolean; errors?: ContactErrors; failed?: string; values?: Record<string, string> };

// ponytail: in-memory limit per server instance; move to a shared store (e.g. Upstash) if spam gets through
const recent = new Map<string, number[]>();
const LIMIT = 3;
const HOUR = 60 * 60 * 1000;

async function sendEmail(to: string, subject: string, text: string, replyTo?: string) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.CONTACT_FROM ?? 'Rotabee <onboarding@resend.dev>', to, subject, text, reply_to: replyTo }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const values = {
    name: String(form.get('name') ?? ''),
    email: String(form.get('email') ?? ''),
    business: String(form.get('business') ?? ''),
    message: String(form.get('message') ?? ''),
  };
  // Bots fill every field, people never see this one: pretend it worked
  if (form.get('website')) return { ok: true };

  const errors = checkContact(values);
  if (Object.keys(errors).length) return { errors, values };

  // By connection, not by the email typed in, which anyone can change. The web server sets this header.
  const key = (await headers()).get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const times = (recent.get(key) ?? []).filter((t) => now - t < HOUR);
  if (times.length >= LIMIT) return { failed: 'You\'ve sent a few messages already. We\'ll reply to those first.', values };
  recent.set(key, [...times, now]);

  if (!process.env.RESEND_API_KEY) {
    // No email service: keep the message in the local inbox on this computer. Hosted, it goes nowhere, and the visitor is told.
    if (LOCAL_MODE) await addEntry('messages', values);
    return { ok: true, notEmailed: true, inbox: LOCAL_MODE };
  }
  try {
    // Only the team is emailed: a reply to whatever address was typed in would let anyone send mail from us
    await sendEmail(process.env.CONTACT_TO ?? SITE.email, `New message from ${values.name} (${values.business || 'no business given'})`, values.message, values.email);
    return { ok: true };
  } catch (err) {
    console.error('Contact email failed:', err);
    return { failed: `We couldn't send that just now. Please try again in a minute, or email ${SITE.email}.`, values };
  }
}

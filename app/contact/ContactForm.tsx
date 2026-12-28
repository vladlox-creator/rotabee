'use client';

import { useActionState } from 'react';
import { sendContact, type ContactState } from './actions';

const input = 'w-full rounded-xl border border-line bg-surface px-4 py-3 text-base outline-none transition-colors focus:border-ink aria-[invalid=true]:border-coral';

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, {} as ContactState);
  const e = state.errors ?? {};
  const v = state.values ?? {};

  if (state.ok) {
    return (
      <div role="status" className="space-y-2 rounded-3xl border border-line bg-surface p-8">
        <p className="font-display text-2xl font-extrabold">Thanks, we&apos;ve got it.</p>
        <p className="text-muted">
          {state.notEmailed
            ? state.inbox
              ? <>Email isn&apos;t connected on this computer, so your message was saved to the <a href="/inbox" className="font-semibold text-ink underline underline-offset-2">inbox</a> instead.</>
              : 'This is a demo, so your message was not emailed and nobody will reply.'
            : "We've emailed you a copy. Rotabee is a demo, so please don't expect a reply from it."}
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-5 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-2 sm:p-8">
      <Field id="name" label="Your name" error={e.name}>
        <input id="name" name="name" autoComplete="name" required defaultValue={v.name} aria-invalid={!!e.name} aria-describedby="name-error" className={input} />
      </Field>
      <Field id="email" label="Email" error={e.email}>
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={v.email} aria-invalid={!!e.email} aria-describedby="email-error" className={input} />
      </Field>
      <Field id="business" label="Type of business" optional wide>
        <select id="business" name="business" defaultValue={v.business ?? ''} className={input}>
          <option value="">Choose one</option>
          {['Café', 'Bakery', 'Restaurant', 'Shop', 'Something else'].map((b) => <option key={b}>{b}</option>)}
        </select>
      </Field>
      <Field id="message" label="Message" error={e.message} wide>
        <textarea id="message" name="message" rows={5} required defaultValue={v.message} aria-invalid={!!e.message} aria-describedby="message-error" placeholder="How many staff and sites, and what's hard about your rota today?" className={input} />
      </Field>
      {/* Spam trap: hidden from people and screen readers */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button disabled={pending} className="btn btn-primary">
          {pending ? 'Sending…' : 'Send message'}
        </button>
        {state.failed && <p role="alert" className="text-coral">{state.failed}</p>}
      </div>
    </form>
  );
}

function Field({ id, label, error, optional, wide, children }: {
  id: string; label: string; error?: string; optional?: boolean; wide?: boolean; children: React.ReactNode;
}) {
  return (
    <div className={`grid gap-1.5 ${wide ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={id} className="font-semibold">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      <p id={`${id}-error`} className="min-h-5 text-sm text-coral">{error}</p>
    </div>
  );
}

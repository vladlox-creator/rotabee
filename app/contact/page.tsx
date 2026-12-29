import type { Metadata } from 'next';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Write to Rotabee about prices, bigger teams or how the rota works. Rotabee is a demo project.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-4">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">Write to us</h1>
        <p className="text-lg text-muted">How many of you are there, and what&apos;s annoying about the rota you have now?</p>
        <p className="rounded-2xl bg-honey-soft px-4 py-3 text-ui text-honey-ink"><strong>This is a demo.</strong> The form works, but Rotabee is fictional and nobody will answer as Rotabee.</p>
      </header>
      <ContactForm />
    </div>
  );
}

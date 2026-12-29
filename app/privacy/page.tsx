import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Privacy, and what\'s real here',
  description: 'What this demo saves, where it saves it, and which parts of Rotabee are made up.',
  alternates: { canonical: '/privacy' },
};

const link = 'font-semibold text-ink underline underline-offset-4 hover:text-honey-ink';

// ponytail: describes the demo as it is hosted now. If Stripe or email is connected, say so here.
export default function Privacy() {
  return (
    <div className="mx-auto max-w-2xl space-y-8 px-4 py-12 text-[18px] leading-relaxed sm:px-6 sm:py-16 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_section]:space-y-3">
      <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">Privacy, and what&apos;s real here</h1>
      <section>
        <h2>What&apos;s made up</h2>
        <p>Rotabee is a demo project. <a href={SITE.code} className={link}>The code is on GitHub</a>. There is no Rotabee company, and nothing here is for sale. The people in the example rota are invented.</p>
        <p>The rota itself is real. It works, and you&apos;re welcome to use it.</p>
      </section>
      <section>
        <h2>Your rota</h2>
        <p>Names, pay and shifts that you type on the <Link href="/try" className={link}>rota page</Link> are saved in your browser, on your device. They are never sent to us. Reset puts the example week back, and clearing your browser data removes everything.</p>
      </section>
      <section>
        <h2>The contact form</h2>
        <p>Our server checks what you send. No email service is connected, so the message isn&apos;t delivered or kept, and the page tells you so. To stop spam, the server remembers your IP address in memory and allows three messages an hour.</p>
      </section>
      <section>
        <h2>Cookies and tracking</h2>
        <p>There are none. If you switch between light and dark, that choice is saved in your browser too.</p>
      </section>
    </div>
  );
}

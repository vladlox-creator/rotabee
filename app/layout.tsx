import type { Metadata } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';
import SiteNav from '@/components/SiteNav';
import ThemeToggle from '@/components/ThemeToggle';
import { LOCAL_MODE } from '@/lib/store';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/content';
import { themeScript } from '@/lib/theme';
import './globals.css';

const bricolage = Bricolage_Grotesque({ variable: '--font-bricolage', subsets: ['latin'], weight: ['600', '800'] });
const jakarta = Plus_Jakarta_Sans({ variable: '--font-jakarta', subsets: ['latin'] });
const jetbrains = JetBrains_Mono({ variable: '--font-jetbrains', subsets: ['latin'], weight: ['500'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Rotabee: staff rota app for cafés, bakeries and shops', template: '%s · Rotabee' },
  alternates: { canonical: '/' },
  description: 'Put your people on shifts and see the wages, the gaps and the short rests before you publish. A working demo, with no account.',
  openGraph: { siteName: 'Rotabee', type: 'website' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        {/* Sets data-theme before first paint, so a saved theme never flashes the wrong one */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans text-[17px] leading-[1.65]">
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', name: 'Rotabee', url: SITE.url, logo: `${SITE.url}/icon.svg`, email: SITE.email }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-strong focus:px-4 focus:py-2 focus:text-on-strong">
          Skip to content
        </a>
        <aside aria-label="About this demo" className="bg-strong px-4 py-2 text-center text-sm text-on-strong/80 print:hidden">
          Demo project, <a className="font-semibold text-honey underline-offset-2 hover:underline" href={SITE.code}>code on GitHub</a>. Rotabee is fictional.
          {LOCAL_MODE && <> · <Link href="/inbox" className="font-semibold text-honey underline-offset-2 hover:underline">Local inbox</Link></>}
        </aside>

        <header className="relative z-30 px-3 pt-3 lg:sticky lg:top-0 print:hidden">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 rounded-[28px] border border-line bg-surface/90 py-1.5 pl-4 pr-1.5 shadow-card backdrop-blur-md max-sm:pb-0 max-sm:[&>nav]:mt-1.5">
            <Link href="/" className="mr-auto flex min-h-11 items-center gap-2 font-display text-xl font-extrabold"><Logo /> <span className="max-[359px]:sr-only">Rotabee</span></Link>
            <SiteNav />
            <ThemeToggle />
            <Link href="/try" className="btn btn-primary min-h-11 whitespace-nowrap px-4 text-ui sm:px-5">Try the rota</Link>
          </div>
        </header>

        <main id="main" className="flex-1">{children}</main>

        <footer className="border-t border-line bg-surface print:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
            <p className="text-muted">Rotabee is a made-up company. The rota is real.</p>
            <ul className="-mx-3 flex flex-wrap">
              {[['/try', 'Try the rota'], ['/pricing', 'Pricing'], ['/guides', 'Guides'], ['/contact', 'Contact'], ['/privacy', 'Privacy']].map(([href, label]) => (
                <li key={href}><Link href={href} className="inline-flex min-h-11 items-center px-3 font-semibold underline-offset-4 hover:underline">{label}</Link></li>
              ))}
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}

// A rota cell with a shift bar: the brand mark
function Logo() {
  return (
    <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true">
      <rect width="28" height="28" rx="7" fill="var(--strong)" />
      <rect x="5" y="8" width="13" height="5" rx="2.5" fill="var(--honey)" />
      <rect x="10" y="16" width="13" height="5" rx="2.5" fill="var(--leaf)" />
    </svg>
  );
}

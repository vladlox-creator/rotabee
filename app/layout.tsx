import type { Metadata } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';
import SiteMenu from '@/components/SiteMenu';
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
  description: 'Build the week\'s staff rota in ten minutes. Staff swap shifts from their phones, and you see the labour cost before you publish.',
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

        {/* A floating dock: the logo, one menu organised by what people came to do, and the main action */}
        <header className="relative z-30 px-3 pt-3 lg:sticky lg:top-0 print:hidden">
          <div className="relative mx-auto flex max-w-6xl items-center gap-x-1.5 rounded-full border border-line bg-surface/85 py-1.5 pl-4 pr-1.5 shadow-card backdrop-blur-md sm:gap-x-2">
            <Link href="/" className="mr-auto flex min-h-11 items-center gap-2 font-display text-xl font-extrabold">
              <Logo /> <span className="max-[419px]:sr-only">Rotabee</span>
            </Link>
            <SiteMenu />
            <ThemeToggle />
            <Link href="/try" className="btn btn-primary min-h-11 gap-2 whitespace-nowrap px-3 text-ui sm:px-5">
              Try it free <span aria-hidden="true" className="btn-arrow hidden size-5 place-items-center rounded-full bg-honey text-xs text-on-honey sm:grid">→</span>
            </Link>
          </div>
        </header>

        <main id="main" className="flex-1">{children}</main>

        <footer className="border-t border-line bg-surface print:hidden">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] sm:px-6">
            <div className="space-y-2">
              <p className="flex items-center gap-2 font-display text-lg font-extrabold"><Logo /> Rotabee</p>
              <p className="max-w-sm text-muted">Staff rotas for cafés, bakeries and small shops. Made for owners who build the week between orders.</p>
            </div>
            <FooterCol title="Product" links={[['/features', 'Features'], ['/try', 'Try it'], ['/pricing', 'Pricing'], ['/customers', 'Example stories'], ['/customers/reviews', 'Sample reviews'], ['/demo', 'Book a call']]} />
            <FooterCol title="Resources" links={[['/guides', 'Guides'], ['/changelog', "What's new"], ['/vs/spreadsheets', 'Rotabee vs a spreadsheet']]} />
            <FooterCol title="Company" links={[['/contact', 'Contact'], ['/privacy', 'Privacy'], ['/terms', 'Terms']]} />
          </div>
          <p className="mx-auto max-w-6xl px-4 pb-8 text-sm text-muted sm:px-6">© 2026 Rotabee Ltd. A fictional company.</p>
        </footer>
      </body>
    </html>
  );
}

function FooterCol({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <p className="eyebrow">{title}</p>
      <ul className="mt-3 space-y-0.5">
        {links.map(([href, label]) => (
          <li key={href}><Link href={href} className="inline-flex min-h-11 items-center hover:text-honey-ink">{label}</Link></li>
        ))}
      </ul>
    </div>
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

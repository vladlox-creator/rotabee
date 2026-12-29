'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [['/pricing', 'Pricing'], ['/guides', 'Guides'], ['/contact', 'Contact']];

// All the links, always visible. The page you're on, or its section, is underlined.
export default function SiteNav() {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="flex gap-1 max-sm:order-last max-sm:w-full max-sm:justify-around max-sm:border-t max-sm:border-line">
      {LINKS.map(([href, label]) => {
        const here = path === href ? 'page' : path.startsWith(`${href}/`) ? 'true' : undefined;
        return (
          <Link key={href} href={href} aria-current={here} className={`inline-flex min-h-11 items-center rounded-full px-3 text-ui font-semibold underline-offset-8 hover:text-honey-ink sm:px-4 ${here ? 'underline decoration-honey decoration-[3px]' : ''}`}>{label}</Link>
        );
      })}
    </nav>
  );
}

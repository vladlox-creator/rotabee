'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

// Organised by what people came to do, not by page name. Each destination appears once.
const GROUPS: { title: string; links: [string, string, string][] }[] = [
  {
    title: 'Try it',
    links: [
      ['/try', 'Build a rota now', 'Works straight away, with no sign-up'],
      ['/start', 'Find the right plan', 'A few quick questions about your team'],
      ['/features', 'See what it does', 'Swaps, open shifts, costs and more'],
    ],
  },
  {
    title: 'Check the cost',
    links: [
      ['/pricing', 'Compare plans', 'From £9 a month, no per-person fees'],
      ['/pricing#savings', 'Work out what you could save', 'Move the sliders to match your business'],
      ['/vs/spreadsheets', 'Rotabee or a spreadsheet?', 'An honest side-by-side'],
    ],
  },
  {
    title: 'See it in use',
    links: [
      ['/for/cafes', 'For cafés', 'Early opens and weekend rushes'],
      ['/for/bakeries', 'For bakeries', 'Early bakes and shared bakers'],
      ['/for/shops', 'For shops', 'Seasonal peaks and part-timers'],
      ['/customers', 'Example stories', 'How a rota week can change'],
    ],
  },
  {
    title: 'Get help',
    links: [
      ['/guides', 'Read the guides', 'Fair rotas, sick cover and rest rules'],
      ['/contact', 'Ask a question', 'Pricing, moving apps or how it works'],
      ['/demo', 'Book a call', 'For groups and chains'],
      ['/changelog', "See what's new", 'Recent updates'],
    ],
  },
];

export default function SiteMenu() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={root}>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="site-menu"
        className="press flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-3 text-ui font-semibold hover:border-muted hover:bg-sunken sm:px-4"
      >
        <span className="sm:hidden">Menu</span>
        <span className="hidden sm:inline">What do you need?</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-4 fill-none stroke-current stroke-2 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {/* Always in the page, so search engines can follow the links; hidden until opened */}
      <nav
        id="site-menu"
        aria-label="Main"
        className={`menu-in absolute inset-x-0 top-[calc(100%+8px)] max-h-[calc(100dvh-7rem)] gap-x-4 gap-y-6 overflow-y-auto rounded-[28px] border border-line bg-surface p-4 shadow-card sm:grid-cols-2 sm:p-6 lg:grid-cols-4 ${open ? 'grid' : 'hidden'}`}
      >
        {GROUPS.map((group) => (
          <section key={group.title} aria-label={group.title}>
            <p className="eyebrow mb-2 px-3">{group.title}</p>
            <ul>
              {group.links.map(([href, title, detail]) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={path === href ? 'page' : undefined}
                    className={`block rounded-2xl px-3 py-2 transition-colors hover:bg-sunken ${path === href ? 'bg-sunken' : ''}`}
                  >
                    <span className="block text-ui font-semibold leading-snug">{title}</span>
                    <span className="block text-sm leading-snug text-muted">{detail}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </div>
  );
}

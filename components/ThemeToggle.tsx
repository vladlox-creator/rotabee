'use client';

import { useEffect, useLayoutEffect } from 'react';
import { THEME_KEY } from '@/lib/theme';

const SYSTEM_DARK = '(prefers-color-scheme: dark)';

// The same choice as the script in <head>: what was saved, otherwise the system theme
const currentTheme = () => {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch { /* storage blocked: follow the system */ }
  if (saved === 'light' || saved === 'dark') return saved;
  return matchMedia(SYSTEM_DARK).matches ? 'dark' : 'light';
};
const apply = (theme: string) => { document.documentElement.dataset.theme = theme; };

export default function ThemeToggle() {
  // Strict Mode's dev remount clears the attribute the <head> script set. Does nothing in production.
  useLayoutEffect(() => apply(currentTheme()), []);

  // Follow the system until a choice is made, and keep other open tabs in step
  useEffect(() => {
    const system = matchMedia(SYSTEM_DARK);
    const sync = () => apply(currentTheme());
    const onStorage = (e: StorageEvent) => { if (e.key === THEME_KEY) sync(); };
    system.addEventListener('change', sync);
    window.addEventListener('storage', onStorage);
    return () => {
      system.removeEventListener('change', sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggle = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, next); } catch { /* storage blocked: applies until reload */ }
    // A soft crossfade of the whole page; instant for reduced motion and in browsers without it
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply(next);
    document.startViewTransition(() => apply(next));
  };

  return (
    <button type="button" onClick={toggle} className="theme-toggle press flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full border border-line-strong text-ui font-semibold hover:border-muted hover:bg-sunken sm:px-4">
      {/* Says what a click does. Phones have room for the icon only, so there the words are for screen readers. */}
      <span className="if-light order-last"><span className="sr-only">Switch to </span><span className="max-sm:sr-only">Dark</span><span className="sr-only"> theme</span></span>
      <span className="if-dark order-last"><span className="sr-only">Switch to </span><span className="max-sm:sr-only">Light</span><span className="sr-only"> theme</span></span>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="if-light size-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="if-dark size-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
  );
}

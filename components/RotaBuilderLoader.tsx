'use client';

import dynamic from 'next/dynamic';

// Browser only: the builder reads localStorage and the address bar as it starts
export default dynamic(() => import('./RotaBuilder'), {
  ssr: false,
  loading: () => <p className="min-h-[1000px] rounded-3xl border border-line bg-surface p-6 text-muted">Loading the rota…</p>,
});

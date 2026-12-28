'use client';

import { useState } from 'react';

// The buttons on this example work, so it never looks clickable without being clickable
export default function SwapDemo() {
  const [answer, setAnswer] = useState<'approved' | 'declined' | null>(null);
  return (
    <div className="rounded-xl border border-line bg-surface p-3 text-sm shadow-card">
      <p className="font-semibold">Swap request</p>
      <p className="text-muted">Sam → Ana · Fri 11:00–19:00</p>
      <div className="mt-2 min-h-11" role="status">
        {answer ? (
          <p className="flex min-h-11 items-center justify-between gap-2 font-semibold">
            <span className={answer === 'approved' ? 'text-leaf-ink' : 'text-muted'}>{answer === 'approved' ? '✓ Approved. Ana has the shift.' : 'Declined. Sam keeps the shift.'}</span>
            <button type="button" onClick={() => setAnswer(null)} className="min-h-11 shrink-0 px-1 font-semibold underline underline-offset-2">Reset</button>
          </p>
        ) : (
          <div className="flex gap-2 text-xs font-semibold">
            <button type="button" onClick={() => setAnswer('approved')} className="press min-h-11 rounded-full bg-strong px-4 text-on-strong">Approve</button>
            <button type="button" onClick={() => setAnswer('declined')} className="press min-h-11 rounded-full border border-line px-4 hover:border-line-strong">Decline</button>
          </div>
        )}
      </div>
    </div>
  );
}

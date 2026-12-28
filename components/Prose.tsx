// Legal pages: a contents list, then numbered sections of paragraphs and bullet lists
export type Block = string | string[];
export type Section = { id: string; title: string; body: Block[] };

export default function Prose({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: Section[] }) {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[220px_1fr]">
      <header className="space-y-4 lg:col-span-2">
        <p className="eyebrow">Legal</p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">{title}</h1>
        <p className="max-w-2xl text-lg text-muted">{intro}</p>
        <p className="text-sm text-muted">Last updated {updated}. Rotabee is a fictional company, so this is sample text written for a demo site.</p>
      </header>

      <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-2 text-sm font-bold">On this page</p>
        <ol className="space-y-0.5 text-ui">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="flex min-h-10 items-center gap-2 rounded-lg px-2 text-muted hover:bg-surface hover:text-ink">
                <span className="w-5 font-mono text-xs tabular-nums">{i + 1}.</span>{s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <article className="max-w-2xl space-y-10">
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 space-y-3">
            <h2 className="font-display text-2xl font-extrabold">{i + 1}. {s.title}</h2>
            {s.body.map((b, j) =>
              typeof b === 'string' ? (
                <p key={j} className="text-muted">{b}</p>
              ) : (
                <ul key={j} className="list-disc space-y-1.5 pl-5 text-muted marker:text-honey">
                  {b.map((li) => <li key={li}>{li}</li>)}
                </ul>
              ),
            )}
          </section>
        ))}
      </article>
    </div>
  );
}

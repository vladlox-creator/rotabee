import JsonLd from '@/components/JsonLd';

// `schema` marks the list up for search results: use it once per page, on the page's main questions
export default function Faq({ items, compact, schema }: { items: [string, string][]; compact?: boolean; schema?: boolean }) {
  return (
    <>
      {schema && <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />}
      <div className={`faq divide-y divide-line ${compact ? '' : 'border-y border-line'}`}>
        {items.map(([q, a]) => (
          <details key={q}>
            <summary className={`flex items-center justify-between gap-4 py-3 font-semibold hover:text-honey-ink ${compact ? 'min-h-12 text-ui' : 'min-h-16 text-[17px]'}`}>
              {q}
              <span className="faq-plus" aria-hidden="true" />
            </summary>
            <p className={`max-w-prose leading-relaxed text-muted ${compact ? 'pb-3 text-ui' : 'pb-5'}`}>{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}

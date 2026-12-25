import { SectionHead, sectionClass } from './Head';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function Faq({ section, alt }: { section: any; alt: boolean }) {
  const items = section.items || [];
  if (!items.length) return null;
  return (
    <section className={sectionClass(alt)} data-reveal="" data-lp-section="faq"><div className="container">
      <SectionHead section={section} />
      <div className="faq">
        {items.map((it: { q?: string; a?: string }, i: number) => (
          <details key={i}><summary><span data-lp-slot="faq_q">{it.q}</span></summary>
            <p data-lp-slot="faq_a">{it.a}</p></details>
        ))}
      </div>
    </div></section>
  );
}

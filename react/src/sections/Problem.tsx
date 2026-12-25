import { Icon } from '../icons';
import { SectionHead, sectionClass } from './Head';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function Problem({ section, alt }: { section: any; alt: boolean }) {
  const cards = section.cards || [];
  if (!cards.length) return null;
  return (
    <section className={sectionClass(alt)} data-reveal="" data-lp-section="problem"><div className="container">
      <SectionHead section={section} />
      <div className="cards">
        {cards.map((c: { icon?: string; title?: string; body?: string }, i: number) => (
          <article className="card" key={i}>
            <div className="card__icon"><Icon name={c.icon} /></div>
            {c.title ? <h3 className="card__title" data-lp-slot="card_title">{c.title}</h3> : null}
            {c.body ? <p className="card__body" data-lp-slot="card_body">{c.body}</p> : null}
          </article>
        ))}
      </div>
    </div></section>
  );
}

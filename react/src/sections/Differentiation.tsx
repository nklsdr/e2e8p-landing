import { Icon } from '../icons';
import { SectionHead, sectionClass } from './Head';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function Differentiation({ section, alt }: { section: any; alt: boolean }) {
  const rows = section.rows || [];
  if (!rows.length) return null;
  return (
    <section className={sectionClass(alt)} data-reveal="" data-lp-section="differentiation"><div className="container">
      <SectionHead section={section} />
      <div className="compare">
        {rows.map((r: { common?: string; ours?: string }, i: number) => (
          <div className="compare__row" key={i}>
            <div className="compare__cell compare__cell--common"><Icon name="alert" className="compare__mark" />
              <span data-lp-slot="compare_cell">{r.common}</span></div>
            <div className="compare__cell compare__cell--ours"><Icon name="check" className="compare__mark" />
              <span data-lp-slot="compare_cell">{r.ours}</span></div>
          </div>
        ))}
      </div>
    </div></section>
  );
}

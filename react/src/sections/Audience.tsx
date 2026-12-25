import { Icon } from '../icons';
import { SectionHead, sectionClass } from './Head';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function Audience({ section, alt }: { section: any; alt: boolean }) {
  const bullets = section.bullets || [];
  if (!bullets.length) return null;
  return (
    <section className={sectionClass(alt)} data-reveal="" data-lp-section="audience"><div className="container">
      <SectionHead section={section} />
      <ul className="bullets">
        {bullets.map((b: string, i: number) => (
          <li key={i}><Icon name="check" /><span data-lp-slot="bullet">{b}</span></li>
        ))}
      </ul>
    </div></section>
  );
}

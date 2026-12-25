import { SectionHead, sectionClass } from './Head';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function HowItWorks({ section, alt }: { section: any; alt: boolean }) {
  const steps = section.steps || [];
  if (!steps.length) return null;
  return (
    <section className={sectionClass(alt)} data-reveal="" data-lp-section="how_it_works"><div className="container">
      <SectionHead section={section} />
      <div className="steps">
        {steps.map((s: { title?: string; body?: string }, i: number) => (
          <div className="step" key={i}>
            <div className="step__num" aria-hidden="true"></div>
            <h3 className="step__title" data-lp-slot="step_title">{s.title}</h3>
            {s.body ? <p className="step__body" data-lp-slot="step_body">{s.body}</p> : null}
          </div>
        ))}
      </div>
    </div></section>
  );
}

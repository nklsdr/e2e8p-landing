// Überzeile und Überschrift. Die Werte kommen fertig aus content.json (Rückfälle wie bei Coriginals schon
// eingerechnet): steht keine Überschrift da, ist die Überzeile die Überschrift.
export function SectionHead({ section }: { section: { headline?: string; label?: string } }) {
  return (
    <>
      {section.label ? <span className="section__label" data-lp-slot="section_label">{section.label}</span> : null}
      {section.headline ? <h2 className="section__title" data-lp-slot="section_headline">{section.headline}</h2> : null}
    </>
  );
}

export function sectionClass(alt: boolean) {
  return alt ? 'section section--alt' : 'section';
}

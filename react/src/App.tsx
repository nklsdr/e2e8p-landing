// Landing Page aus Coriginals — React/Vite-Fassung (Export-Plan §7.3).
// Alle Texte stehen in content.json, die Gestaltung in theme.css (dieselbe CSS wie die Seite bei Coriginals).
// Die Markierungen data-lp-section / data-lp-slot bitte stehen lassen: mit ihnen lernt Coriginals aus der Seite
// und kann Texte testen. Das Absenden des Formulars erledigt das Verbindungsstück (index.html).
import content from './content.json';
import { Hero } from './sections/Hero';
import { Problem } from './sections/Problem';
import { Differentiation } from './sections/Differentiation';
import { HowItWorks } from './sections/HowItWorks';
import { Audience } from './sections/Audience';
import { Faq } from './sections/Faq';
import { Signup } from './sections/Signup';
import { Footer } from './sections/Footer';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SECTIONS: Record<string, (props: { section: any; alt: boolean }) => JSX.Element | null> = {
  problem: Problem,
  differentiation: Differentiation,
  how_it_works: HowItWorks,
  audience: Audience,
  faq: Faq,
};

export default function App() {
  const sections = (content.sections || []).filter((s: { type: string }) => SECTIONS[s.type]);
  let band = 0;
  const address = content.meta?.address;
  return (
    <>
      {content.notice ? <div className="notice">{content.notice}</div> : null}
      <a className="skip" href="#inhalt">Zum Inhalt springen</a>
      <main id="inhalt" {...(address ? { 'data-lp-address': address } : {})}>
        <Hero />
        {sections.map((s: { type: string }, i: number) => {
          band += 1;
          const Section = SECTIONS[s.type];
          return <Section key={i} section={s} alt={band % 2 === 1} />;
        })}
        <Signup alt={(band + 1) % 2 === 1} />
      </main>
      <Footer />
    </>
  );
}

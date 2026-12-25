import content from '../content.json';
import { SignupForm } from './Signup';

export function Hero() {
  const h = content.hero;
  const split = h.layout === 'split';
  return (
    <section className={split ? 'hero hero--split' : 'hero hero--centered'} data-lp-section="hero">
      <div className="hero__glow" aria-hidden="true"></div>
      <div className="container"><div className="hero__grid">
        <div>
          <h1 className="hero__headline" data-lp-slot="hero_headline">{h.headline}</h1>
          {h.subline ? <p className="hero__subline" data-lp-slot="hero_subline">{h.subline}</p> : null}
          {!split ? <a className="btn btn--primary" href="#anmeldung" data-cta="" data-lp-slot="cta_label">{h.cta_label}</a> : null}
        </div>
        {split ? <div data-reveal=""><div className="card"><SignupForm suffix="hero" /></div></div> : null}
      </div></div>
    </section>
  );
}

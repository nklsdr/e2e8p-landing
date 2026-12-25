import content from '../content.json';

export function Footer() {
  return (
    <footer className="footer"><div className="container"><div className="footer__inner">
      <span>{content.provider}</span>
      <span><a href={content.legal.imprint}>Impressum</a> · <a href={content.legal.privacy}>Datenschutz</a>
        {/* Rechtstexte je Vorhaben §9.1: AGB und Widerrufsbelehrung, wenn es sie gibt (ältere Kopien ohne „extra“). */}
        {((content.legal as { extra?: { label: string; url: string }[] }).extra ?? []).map((x) => (
          <span key={x.url}> · <a href={x.url}>{x.label}</a></span>
        ))}</span>
    </div>
      <div className="footer__network"><a href="https://coriginals.com/" rel="nofollow">
        <img src="/coriginals.svg" alt="coriginals" width={96} height={20} loading="lazy" decoding="async" />
        <span>Part of the coriginals network</span></a></div>
    </div></footer>
  );
}

import content from '../content.json';

const LABELS: Record<string, [string, string, string, string, boolean]> = {
  email: ['E-Mail-Adresse', 'email', 'email', 'name@beispiel.de', true],
  name: ['Name', 'text', 'name', '', false],
  company: ['Unternehmen', 'text', 'organization', '', false],
};

// Kein React-Zustand: das Markup trägt die Markierungen, das Absenden erledigt das Verbindungsstück (§7.3).
export function SignupForm({ suffix }: { suffix: string }) {
  const f = content.form;
  const c = content.consent;
  return (
    <form className="form" method="post" action={content.signup_action} data-lp-form="signup" noValidate>
      <input type="hidden" name="page_id" value={content.page.id} />
      <input type="hidden" name="variant_id" value={content.page.variant} />
      <input type="hidden" name="consent_version" value={c.version} />
      <div className="hp" aria-hidden="true">
        <label htmlFor={`lp-website-${suffix}`}>Website</label>
        <input id={`lp-website-${suffix}`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div data-form-body="">
        {(f.fields || ['email']).filter((k: string) => LABELS[k]).map((k: string) => {
          const [label, type, auto, placeholder, required] = LABELS[k];
          const id = `lp-${k}-${suffix}`;
          return (
            <div className="form__field" key={k}><label htmlFor={id}>{label}</label>
              <input id={id} name={k} type={type} autoComplete={auto} maxLength={180}
                placeholder={placeholder || undefined} required={required} /></div>
          );
        })}
        <div className="form__consent">
          <input type="checkbox" id={`lp-consent-${suffix}`} name="consent" value="1" required />
          <label htmlFor={`lp-consent-${suffix}`}>{c.before}<a href={c.link_url} target="_blank" rel="noopener">{c.link_text}</a>{c.after}</label>
        </div>
        <button className="btn btn--primary btn--full" type="submit" data-cta="" data-lp-slot="form_button">{f.button_label}</button>
        <p className="form__note">{content.form_note}</p>
      </div>
      <p className="form__error" data-error="" role="alert" tabIndex={-1} hidden></p>
      <p className="form__note" data-success="" data-lp-slot="form_success" role="status" tabIndex={-1} hidden>{f.success_text}</p>
    </form>
  );
}

export function Signup({ alt }: { alt: boolean }) {
  const f = content.form;
  return (
    <section className={`${alt ? 'section section--alt' : 'section'} signup`} id="anmeldung" data-reveal="" data-lp-section="signup">
      <div className="container container--narrow">
        <h2 className="signup__title" data-lp-slot="form_headline">{f.headline}</h2>
        {f.subline ? <p className="signup__subline" data-lp-slot="form_subline">{f.subline}</p> : null}
        <SignupForm suffix="end" />
      </div>
    </section>
  );
}

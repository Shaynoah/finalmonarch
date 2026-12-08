import { contact } from '../../data/contact'

export default function HomeCta() {
  return (
    <section className="mh-cta-wrap" aria-labelledby="mh-cta-title">
      <div className="mh-cta">
        <div className="mh-cta-copy">
          <h2 id="mh-cta-title">Partner with a Trusted Insurer</h2>
          <p>Experience stability, service excellence and innovative solutions.</p>
        </div>
        <a className="mh-btn" href={contact.quotationPortal} target="_blank" rel="noopener noreferrer">
          Get a Quote
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  )
}

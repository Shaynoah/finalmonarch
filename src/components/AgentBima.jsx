import React from 'react'
import { contact, whatsAppLink } from '../data/contact'
import { heroMedia } from './home/homeMedia'
import './agentBima.css'

const journey = [
  { id: 'register', label: 'Register', href: '#register' },
  { id: 'sell', label: 'Sell cover', href: '#sell' },
  { id: 'earn', label: 'Earn', href: '#earn' },
]

const chapters = [
  {
    id: 'register',
    number: '01',
    title: 'Register once',
    summary: 'Set up your Agent Bima account',
    action: {
      label: 'Open agent portal',
      href: contact.agentPortal,
      external: true,
    },
    steps: [
      { title: 'Open the portal', detail: 'agent.monarchinsurance.co.ke' },
      { title: 'Enter your IRA number', detail: 'Required to sign in' },
      { title: 'Confirm KRA, ID & email', detail: 'Your identity details' },
      { title: 'Check your email', detail: 'Username, password & portal link' },
    ],
  },
  {
    id: 'sell',
    number: '02',
    title: 'Sell a cover',
    summary: 'Issue a digital certificate in five moves',
    steps: [
      { title: 'Log in to Agent Bima' },
      { title: 'Pick TPO or TOR', detail: 'Then choose the vehicle class' },
      { title: 'Verify client & vehicle', detail: 'NTSA · KRA/IPRS · DMVIC run automatically' },
      { title: 'Collect M-Pesa payment', detail: 'Exact premium via STK Push' },
      { title: 'Certificate issued', detail: 'Official digital DMVIC certificate' },
    ],
  },
  {
    id: 'earn',
    number: '03',
    title: 'Track & earn',
    summary: 'Monitor business and unlock payouts',
    steps: [
      { title: 'View covers & renewals', detail: 'All from your dashboard' },
      { title: 'Earn 10% commission', detail: 'On eligible gross TPO covers' },
      { title: 'Upload IRA to get paid', detail: 'Sell first — upload later for commission payouts' },
    ],
  },
]

const AgentBima = () => {
  const registerHref = contact.agentPortal
  const whatsappHref = whatsAppLink()
  const heroImage = heroMedia.agentBima.src

  return (
    <article className="agb-page">
      <header className="agb-banner">
        <img
          className="agb-banner-image"
          src={heroImage}
          alt=""
          loading="eager"
          decoding="async"
        />
        <div className="agb-banner-shade" aria-hidden="true" />
        <div className="agb-banner-content">
          <p className="agb-kicker">IRA-licensed agents</p>
          <h1 className="agb-banner-title">
            <span className="agb-banner-accent">How to use Agent Bima</span>
          </h1>
          <div className="agb-banner-actions">
            <a
              className="agb-btn agb-btn-gold"
              href={registerHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start registration
            </a>
          </div>
        </div>
      </header>

      <nav className="agb-journey" aria-label="Agent Bima process">
        <div className="agb-wrap agb-journey-inner">
          {journey.map((item, index) => (
            <React.Fragment key={item.id}>
              {index > 0 ? (
                <span className="agb-journey-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14M13 6l6 6-6 6"
                    />
                  </svg>
                </span>
              ) : null}
              <a className="agb-journey-link" href={item.href}>
                <span className="agb-journey-index">{String(index + 1).padStart(2, '0')}</span>
                <span>{item.label}</span>
              </a>
            </React.Fragment>
          ))}
        </div>
      </nav>

      <div className="agb-wrap agb-body">
        {chapters.map((chapter) => (
          <section
            key={chapter.id}
            className={`agb-board agb-board-${chapter.steps.length}`}
            id={chapter.id}
            aria-labelledby={`${chapter.id}-heading`}
          >
            <header className="agb-board-head">
              <div className="agb-board-titleblock">
                <span className="agb-board-num" aria-hidden="true">
                  {chapter.number}
                </span>
                <div>
                  <h2 id={`${chapter.id}-heading`}>{chapter.title}</h2>
                  <p className="agb-board-summary">{chapter.summary}</p>
                </div>
              </div>
              {chapter.action ? (
                <a
                  className="agb-btn agb-btn-outline"
                  href={chapter.action.href}
                  target={chapter.action.external ? '_blank' : undefined}
                  rel={chapter.action.external ? 'noopener noreferrer' : undefined}
                >
                  {chapter.action.label}
                </a>
              ) : null}
            </header>

            <ol className="agb-path">
              {chapter.steps.map((step, index) => (
                <li key={step.title} className="agb-path-step">
                  <div className="agb-path-card">
                    <span className="agb-path-watermark" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="agb-path-badge">{index + 1}</span>
                    <h3>{step.title}</h3>
                    {step.detail ? <p>{step.detail}</p> : null}
                  </div>
                  {index < chapter.steps.length - 1 ? (
                    <span className="agb-path-connector" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <path
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 12h14M13 6l6 6-6 6"
                        />
                      </svg>
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section className="agb-footer-bar" aria-labelledby="help-heading">
          <div>
            <h2 id="help-heading">Stuck on a step?</h2>
            <p>WhatsApp support for registration or portal access.</p>
          </div>
          <div className="agb-footer-actions">
            <a
              className="agb-btn agb-btn-gold"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {contact.whatsappDisplay}
            </a>
            <a
              className="agb-btn agb-btn-on-green"
              href={registerHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Register now
            </a>
          </div>
        </section>
      </div>
    </article>
  )
}

export default AgentBima

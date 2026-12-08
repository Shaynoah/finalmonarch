import React from 'react'
import { Link } from 'react-router-dom'
import { lifeProductFamilies } from '../data/productCatalog'
import { lifeCoverMedia } from '../data/lifeCoverMedia'

const familyMeta = {
  'loan-mortgage': {
    kicker: 'Credit cover',
    lead: 'Protect loans and mortgages so families are not left carrying the debt.',
  },
  'life-protection': {
    kicker: 'Life cover',
    lead: 'Group and individual protection that looks after people when it matters most.',
  },
  'pensions-savings': {
    kicker: 'Retirement',
    lead: 'Pension plans that help members build savings for life after work.',
  },
}

const itemImages = {
  '/group-credit-life': lifeCoverMedia.loanProtection,
  '/group-mortgage-protection': lifeCoverMedia.loanProtection,
  '/group-life': lifeCoverMedia.life,
  '/group-life-insurance': lifeCoverMedia.life,
  '/individual-last-expense': lifeCoverMedia.life,
  '/individual-pension': lifeCoverMedia.pension,
}

const itemNotes = {
  '/group-credit-life': 'Clears outstanding loans if a borrower dies or is permanently disabled.',
  '/group-mortgage-protection': 'Keeps the family home secure when mortgage repayments cannot continue.',
  '/group-life': 'Employee life cover with flexible benefits for dependents.',
  '/group-life-insurance': 'Funeral and last-expense support for groups and organisations.',
  '/individual-last-expense': 'Immediate last-expense cover for individuals and families.',
  '/individual-pension': 'A personal pension plan to grow long-term retirement savings.',
}

const heroPanels = [
  { id: 'loan-mortgage', label: 'Loan cover', image: lifeCoverMedia.loanProtection },
  { id: 'life-protection', label: 'Life cover', image: lifeCoverMedia.life },
  { id: 'pensions-savings', label: 'Pensions', image: lifeCoverMedia.pension },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 17L17 7M9 7h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ProductTile({ item, featured = false }) {
  const image = itemImages[item.link]
  const note = itemNotes[item.link]

  return (
    <Link to={item.link} className={`gio-tile${featured ? ' is-featured' : ''}`}>
      <span className="gio-tile-media">
        <span className="gio-tile-fallback" aria-hidden="true" />
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
          />
        ) : null}
        <span className="gio-tile-shade" aria-hidden="true" />
        <span className="gio-tile-meta">
          <span className="gio-tile-eyebrow">Explore cover</span>
          <span className="gio-tile-label">{item.label}</span>
          {note ? <span className="gio-tile-note">{note}</span> : null}
        </span>
        <span className="gio-tile-arrow" aria-hidden="true">
          <ArrowIcon />
        </span>
      </span>
    </Link>
  )
}

function ProductFamily({ family }) {
  const meta = familyMeta[family.id] || {}
  const flatItems = family.sections.flatMap((section) => section.items)
  const count = flatItems.length

  return (
    <section className="gio-family" id={family.id} aria-labelledby={`${family.id}-title`}>
      <header className="gio-family-head">
        {meta.kicker ? <p className="gio-family-kicker">{meta.kicker}</p> : null}
        <div className="gio-family-title-row">
          <h2 id={`${family.id}-title`}>{family.title}</h2>
          {meta.lead ? <p className="gio-family-lead">{meta.lead}</p> : null}
        </div>
      </header>

      <div
        className={`gio-tile-grid${count === 2 ? ' is-two' : ''}${count === 3 ? ' is-three' : ''}${count === 1 ? ' is-one' : ''}`}
      >
        {flatItems.map((item, index) => (
          <ProductTile
            key={`${item.label}-${item.link}`}
            item={item}
            featured={family.id === 'life-protection' && index === 0}
          />
        ))}
      </div>
    </section>
  )
}

const LifeInsuranceOverview = () => {
  return (
    <section className="gio-page lio-page">
      <header className="gio-hero">
        <div className="gio-hero-visual" aria-hidden="true">
          <img src={lifeCoverMedia.hero} alt="" />
          <span className="gio-hero-shade" />
        </div>
        <div className="gio-wrap gio-hero-content">
          <p className="gio-kicker">Life &amp; pensions</p>
          <h1>Cover that protects people, loans and retirement plans</h1>
          <p className="gio-hero-lead">
            Loan protection, life cover and pension plans in one place. Motor, bonds, business and home live on the{' '}
            <Link to="/general-insurance">general insurance</Link> page.
          </p>
          <nav className="gio-hero-panels gio-hero-panels-three" aria-label="Jump to a product family">
            {heroPanels.map((panel) => (
              <a key={panel.id} className="gio-hero-panel" href={`#${panel.id}`}>
                <span className="gio-hero-panel-media">
                  <img src={panel.image} alt="" loading="lazy" decoding="async" />
                </span>
                <span className="gio-hero-panel-label">{panel.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="gio-wrap gio-body">
        {lifeProductFamilies.map((family) => (
          <ProductFamily key={family.id} family={family} />
        ))}
      </div>
    </section>
  )
}

export default LifeInsuranceOverview

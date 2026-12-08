import React from 'react'
import { Link } from 'react-router-dom'
import { generalProductFamilies } from '../data/productCatalog'
import { motorCoverMedia } from '../data/motorCoverMedia'
import { bondsCoverMedia } from '../data/bondsCoverMedia'
import { businessCoverMedia } from '../data/businessCoverMedia'
import { homePersonalCoverMedia } from '../data/homePersonalCoverMedia'

const familyMeta = {
  'motor-insurance': {
    kicker: 'On the road',
    lead: 'Private, commercial, PSV and motorcycle cover for every journey.',
  },
  bonds: {
    kicker: 'Guarantees',
    lead: 'Tender, performance, immigration and NEA bonds for contracts and compliance.',
  },
  'business-cover': {
    kicker: 'For enterprise',
    lead: 'Liability, property, engineering, workplace and cargo solutions for Kenyan businesses.',
  },
  'home-personal': {
    kicker: 'At home',
    lead: 'Domestic package, personal accident, valuables and golfers’ cover for everyday life.',
  },
}

const itemImages = {
  '/motor-vehicle': motorCoverMedia.privateCar,
  '/commercial-vehicle': motorCoverMedia.commercial,
  '/chauffeur-driven-psv': motorCoverMedia.psv,
  '/motor-cycle': motorCoverMedia.motorcycle,
  '/tender': bondsCoverMedia.tender,
  '/performance': bondsCoverMedia.performance,
  '/immigration-security': bondsCoverMedia.immigration,
  '/immigration-security?variant=nea-bonds': bondsCoverMedia.nea,
  '/domestic-package': homePersonalCoverMedia.home,
  '/personal-accident': homePersonalCoverMedia.studentAccident,
  '/group-personal-accident?variant=student': homePersonalCoverMedia.studentAccident,
  '/valuables-all-risks': homePersonalCoverMedia.personalBelongings,
  '/golfers-insurance': homePersonalCoverMedia.golf,
}

const itemNotes = {
  '/motor-vehicle': 'Comprehensive and third-party options for private cars.',
  '/commercial-vehicle': 'Cover built for vans, trucks and fleet work.',
  '/chauffeur-driven-psv': 'Protection tailored for passenger service vehicles.',
  '/motor-cycle': 'Affordable cover for everyday two-wheel travel.',
  '/tender': 'Bid bonds that keep tenders moving.',
  '/performance': 'Contract performance guarantees for delivery.',
  '/immigration-security': 'Security bonds for immigration requirements.',
  '/immigration-security?variant=nea-bonds': 'NEA bonds for employment compliance.',
  '/domestic-package': 'Home contents and buildings in one package.',
  '/personal-accident': 'Personal accident cover for individuals and families.',
  '/group-personal-accident?variant=student': 'Accident cover for students and groups.',
  '/valuables-all-risks': 'Jewellery, gadgets and personal belongings.',
  '/golfers-insurance': 'Clubs, liability and course-side cover.',
}

const sectionImages = {
  'Liability insurance': businessCoverMedia.liability,
  'Property & premises': businessCoverMedia.property,
  'Theft & money': businessCoverMedia.property,
  'Engineering, machinery & equipment': businessCoverMedia.engineering,
  'Work injury & accident': businessCoverMedia.workplace,
  'Goods & shipping': businessCoverMedia.cargo,
}

const heroPanels = [
  { id: 'motor-insurance', label: 'Motor', image: motorCoverMedia.privateCar },
  { id: 'bonds', label: 'Bonds', image: bondsCoverMedia.tender },
  { id: 'business-cover', label: 'Business', image: businessCoverMedia.property },
  { id: 'home-personal', label: 'Home', image: homePersonalCoverMedia.home },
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

function BusinessSectionCard({ section }) {
  const image = sectionImages[section.title]
  return (
    <article className="gio-panel">
      <div className="gio-panel-media">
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
        <span className="gio-panel-shade" aria-hidden="true" />
        <h3>{section.title}</h3>
      </div>
      <ul className="gio-panel-links">
        {section.items.map((item) => (
          <li key={`${item.label}-${item.link}`}>
            <Link to={item.link}>
              <span>{item.label}</span>
              <ArrowIcon />
            </Link>
          </li>
        ))}
      </ul>
    </article>
  )
}

function ProductFamily({ family }) {
  const meta = familyMeta[family.id] || {}
  const isBusiness = family.id === 'business-cover'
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

      {isBusiness ? (
        <div className="gio-panel-grid">
          {family.sections.map((section) => (
            <BusinessSectionCard key={section.title} section={section} />
          ))}
        </div>
      ) : (
        <div
          className={`gio-tile-grid${count === 4 ? ' is-four' : ''}${count === 5 ? ' is-five' : ''}`}
        >
          {flatItems.map((item, index) => (
            <ProductTile
              key={`${item.label}-${item.link}`}
              item={item}
              featured={family.id === 'motor-insurance' && index === 0}
            />
          ))}
        </div>
      )}
    </section>
  )
}

const GeneralInsuranceOverview = () => {
  return (
    <section className="gio-page">
      <header className="gio-hero">
        <div className="gio-hero-visual" aria-hidden="true">
          <img src={motorCoverMedia.privateCar} alt="" />
          <span className="gio-hero-shade" />
        </div>
        <div className="gio-wrap gio-hero-content">
          <p className="gio-kicker">General insurance</p>
          <h1>Protection built for every part of life and business</h1>
          <p className="gio-hero-lead">
            Motor, bonds, business and home cover in one place. Life and pension products live on the{' '}
            <Link to="/life-insurance">life insurance</Link> page.
          </p>
          <nav className="gio-hero-panels" aria-label="Jump to a product family">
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
        {generalProductFamilies.map((family) => (
          <ProductFamily key={family.id} family={family} />
        ))}
      </div>
    </section>
  )
}

export default GeneralInsuranceOverview

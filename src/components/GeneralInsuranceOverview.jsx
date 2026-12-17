import React, { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { generalProductFamilies } from '../data/productCatalog'
import { motorCoverMedia } from '../data/motorCoverMedia'
import { bondsCoverMedia } from '../data/bondsCoverMedia'
import { businessCoverMedia } from '../data/businessCoverMedia'
import { homePersonalCoverMedia } from '../data/homePersonalCoverMedia'
import './generalInsuranceOverview.css'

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
  '/personal-accident': homePersonalCoverMedia.individualAccident,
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
  'Theft & money': businessCoverMedia.burglary,
  'Engineering, machinery & equipment': businessCoverMedia.engineering,
  'Work injury & accident': businessCoverMedia.workplace,
  'Goods & shipping': businessCoverMedia.cargo,
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 17L17 7M9 7h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const GeneralInsuranceOverview = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const familyIds = useMemo(() => new Set(generalProductFamilies.map((fam) => fam.id)), [])
  const hashFamily = location.hash.replace(/^#/, '')
  const initialFamily = familyIds.has(hashFamily) ? hashFamily : 'all'
  const [activeFamily, setActiveFamily] = useState(initialFamily)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const id = location.hash.replace(/^#/, '')
    if (familyIds.has(id)) {
      setActiveFamily(id)
      return
    }
    if (!id) setActiveFamily('all')
  }, [location.hash, familyIds])

  const familyCounts = useMemo(() => {
    const map = {}
    let total = 0
    for (const fam of generalProductFamilies) {
      const count = fam.sections.reduce((acc, sec) => acc + sec.items.length, 0)
      map[fam.id] = count
      total += count
    }
    map.all = total
    return map
  }, [])

  const filteredFamilies = useMemo(() => {
    const q = query.trim().toLowerCase()
    return generalProductFamilies
      .filter((fam) => activeFamily === 'all' || fam.id === activeFamily)
      .map((fam) => {
        if (!q) return fam
        const sections = fam.sections
          .map((sec) => ({
            ...sec,
            items: sec.items.filter(
              (item) =>
                item.label.toLowerCase().includes(q) ||
                (itemNotes[item.link] || '').toLowerCase().includes(q) ||
                sec.title.toLowerCase().includes(q)
            ),
          }))
          .filter((sec) => sec.items.length > 0)
        return { ...fam, sections }
      })
      .filter((fam) => fam.sections.length > 0)
  }, [activeFamily, query])

  const selectFamily = (id) => {
    setActiveFamily(id)
    const nextHash = id === 'all' ? '/general-insurance' : `/general-insurance#${id}`
    navigate(nextHash, { replace: true })
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id === 'all' ? 'gi-catalog' : id)
      if (!target) return
      const header = document.querySelector('.site-header') || document.querySelector('header')
      const spacer = document.querySelector('.header-spacer')
      const headerHeight = Math.max(
        header ? header.getBoundingClientRect().height : 0,
        spacer ? spacer.getBoundingClientRect().height : 0,
        140
      )
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 28
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    })
  }

  return (
    <section className="gi-page">
      <header className="gi-hero">
        <div className="gi-wrap gi-hero-grid">
          <div>
            <p className="gi-kicker">General Insurance</p>
            <h1>Cover for what you own, run and rely on</h1>
            <p className="gi-hero-lead">
              From your vehicle and home to your business and contractual commitments, explore insurance solutions for the risks that matter to you.
            </p>
            <div className="gi-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                placeholder="Search covers (e.g. Private Car, Tender Bond, WIBA, Domestic)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search general insurance covers"
              />
              {query && (
                <button type="button" aria-label="Clear search" onClick={() => setQuery('')}>
                  ×
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="gi-wrap">
        <div id="gi-catalog" className="gi-tabs" role="tablist" aria-label="General insurance categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeFamily === 'all'}
            className={`gi-tab${activeFamily === 'all' ? ' is-active' : ''}`}
            onClick={() => setActiveFamily('all')}
          >
            <span>All Covers</span>
            <span className="gi-tab-count">{familyCounts.all}</span>
          </button>
          {generalProductFamilies.map((fam) => (
            <button
              key={fam.id}
              type="button"
              role="tab"
              aria-selected={activeFamily === fam.id}
              className={`gi-tab${activeFamily === fam.id ? ' is-active' : ''}`}
              onClick={() => setActiveFamily(fam.id)}
            >
              <span>{fam.title}</span>
              <span className="gi-tab-count">{familyCounts[fam.id]}</span>
            </button>
          ))}
        </div>

        {filteredFamilies.length === 0 ? (
          <div className="gi-empty">
            <h3>No matching insurance covers</h3>
            <p>Try a different keyword or reset the category filter to browse all products.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setActiveFamily('all')
              }}
            >
              Show all covers
            </button>
          </div>
        ) : (
          filteredFamilies.map((family) => {
            const isBusiness = family.id === 'business-cover'
            const flatItems = family.sections.flatMap((sec) => sec.items)

            return (
              <section key={family.id} className="gi-family" id={family.id}>
                <header className="gi-family-head">
                  <h2>{family.title}</h2>
                </header>

                {isBusiness ? (
                  <div className="gi-biz-grid">
                    {family.sections.map((section) => (
                      <article key={section.title} className="gi-biz-card">
                        <div className="gi-biz-media">
                          {sectionImages[section.title] && (
                            <img src={sectionImages[section.title]} alt="" loading="lazy" decoding="async" />
                          )}
                          <span className="gi-biz-shade" aria-hidden="true" />
                          <h3>{section.title}</h3>
                        </div>
                        <ul className="gi-biz-links">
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
                    ))}
                  </div>
                ) : (
                  <>
                    <div
                      className={`gi-cards-grid gi-cards-count-${Math.min(flatItems.length, 4)}`}
                    >
                      {flatItems.map((item) => (
                        <Link key={`${item.label}-${item.link}`} to={item.link} className="gi-card">
                          <div className="gi-card-media">
                            {itemImages[item.link] && (
                              <img src={itemImages[item.link]} alt="" loading="lazy" decoding="async" />
                            )}
                          </div>
                          <div className="gi-card-body">
                            <h3>{item.label}</h3>
                            {itemNotes[item.link] && <p>{itemNotes[item.link]}</p>}
                            <span className="gi-card-cta">
                              <span>Explore Cover</span>
                              <ArrowIcon />
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </section>
            )
          })
        )}
      </div>
    </section>
  )
}

export default GeneralInsuranceOverview

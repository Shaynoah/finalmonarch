import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { lifeProductFamilies } from '../data/productCatalog'
import { lifeCoverMedia } from '../data/lifeCoverMedia'
import { contact, branches } from '../data/contact'
import './generalInsuranceOverview.css'

const mainPhone =
  branches.find((branch) => branch.id === 'nairobi')?.phones.find((entry) => entry.main) ||
  branches[0]?.phones[0]

const itemImages = {
  '/group-credit-life': lifeCoverMedia.groupCreditAssurance,
  '/group-mortgage-protection': lifeCoverMedia.groupMortgageProtection,
  '/group-life': lifeCoverMedia.life,
  '/group-life-insurance': lifeCoverMedia.groupLastExpense,
  '/individual-last-expense': lifeCoverMedia.individualLastExpense,
  '/individual-pension': lifeCoverMedia.individualPension,
}

const itemNotes = {
  '/group-credit-life':
    "Helps settle a borrower's outstanding loan balance in the event of death or permanent disability, subject to the policy terms.",
  '/group-mortgage-protection':
    'Provides cover for outstanding mortgage requirements if a borrower dies or becomes permanently disabled, subject to the policy terms.',
  '/group-life': 'Employee life cover with flexible benefits for dependents.',
  '/group-life-insurance': 'Funeral and last-expense support for groups and organisations.',
  '/individual-last-expense': 'Immediate last-expense cover for individuals and families.',
  '/individual-pension': 'A personal pension plan to grow long-term retirement savings.',
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 17L17 7M9 7h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path
        d="M7 3.8h2.8l1.2 3.1-1.8 1.1a11.6 11.6 0 0 0 5.8 5.8l1.1-1.8 3.1 1.2V18a1.6 1.6 0 0 1-1.6 1.6C8.8 19.6 4.4 15.2 4.4 6.4A2.6 2.6 0 0 1 7 3.8z"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3.2" y="5.2" width="17.6" height="13.6" rx="2" />
      <path d="M4.2 7.2 12 12.4l7.8-5.2" strokeLinejoin="round" />
    </svg>
  )
}

const LifeInsuranceOverview = () => {
  const [activeFamily, setActiveFamily] = useState('all')
  const [query, setQuery] = useState('')

  const familyCounts = useMemo(() => {
    const counts = { all: 0 }
    lifeProductFamilies.forEach((fam) => {
      const total = fam.sections.reduce((acc, sec) => acc + sec.items.length, 0)
      counts[fam.id] = total
      counts.all += total
    })
    return counts
  }, [])

  const filteredFamilies = useMemo(() => {
    const q = query.trim().toLowerCase()
    return lifeProductFamilies
      .filter((fam) => activeFamily === 'all' || fam.id === activeFamily)
      .map((fam) => {
        if (!q) return fam
        const sections = fam.sections
          .map((sec) => ({
            ...sec,
            items: sec.items.filter((item) => {
              const note = itemNotes[item.link] || ''
              return (
                item.label.toLowerCase().includes(q) ||
                note.toLowerCase().includes(q) ||
                fam.title.toLowerCase().includes(q)
              )
            }),
          }))
          .filter((sec) => sec.items.length > 0)
        return { ...fam, sections }
      })
      .filter((fam) => fam.sections.length > 0)
  }, [activeFamily, query])

  const heroStyle = {
    background: `linear-gradient(95deg, rgba(2, 31, 20, 0.72) 0%, rgba(3, 45, 29, 0.48) 52%, rgba(6, 75, 50, 0.18) 100%), url('${lifeCoverMedia.hero}') center / cover no-repeat`,
  }

  return (
    <section className="gi-page">
      <header className="gi-hero" style={heroStyle}>
        <div className="gi-wrap gi-hero-grid">
          <div>
            <p className="gi-kicker">Life &amp; Pensions</p>
            <h1>Protecting Your Life, Loved Ones &amp; Financial Future.</h1>
            <p className="gi-hero-lead">
              Explore insurance &amp; pension solutions designed to provide financial protection, support your loved ones &amp; help you plan for retirement.
            </p>
            <div className="gi-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                placeholder="Search covers (e.g. Group Credit, Mortgage, Last Expense, Pension)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search life and pension covers"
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
        <div id="gi-catalog" className="gi-tabs" role="tablist" aria-label="Life and pension categories">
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
          {lifeProductFamilies.map((fam) => (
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
            const flatItems = family.sections.flatMap((sec) => sec.items)

            return (
              <section key={family.id} className="gi-family" id={family.id}>
                <header className="gi-family-head">
                  <h2>{family.title}</h2>
                </header>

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
              </section>
            )
          })
        )}

        <section className="gi-cta" aria-label="Contact us about life and pension covers">
          <div>
            <h2>Need help choosing a life cover?</h2>
            <p>Speak with our team for advice, a quotation, or help picking the right life or pension option.</p>
          </div>
          <div className="gi-cta-actions">
            {mainPhone ? (
              <a className="gi-btn-gold" href={mainPhone.tel}>
                <PhoneIcon />
                <span>Call {mainPhone.display}</span>
              </a>
            ) : null}
            <a className="gi-btn-outline" href={`mailto:${contact.requestsEmail}`}>
              <MailIcon />
              <span>Email {contact.requestsEmail}</span>
            </a>
          </div>
        </section>
      </div>
    </section>
  )
}

export default LifeInsuranceOverview

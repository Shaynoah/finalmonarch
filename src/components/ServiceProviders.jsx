import React, { useEffect, useMemo, useState } from 'react'
import { headOffice } from '../data/contact'
import './serviceProviders.css'

const roadsidePhones = ['+254738669931', '+254705426931']
  .map((e164) => headOffice.phones.find((entry) => entry.e164 === e164))
  .filter(Boolean)

const dealershipGarages = [
  'Ryce Motors',
  'General Motors',
  'Subaru Kenya',
  'TransAfrica Motors',
  'Marshalls East Africa',
  'CMC Motors Group',
  'Amazon Motors',
  'Toyota East Africa',
  'DT Dobie',
]

const garages = [
  {
    name: 'De-Kelvins Garage',
    contactPerson: 'Amos',
    email: 'info@dekelvinsautoservice.com',
    phone: '0722 651618, 0716 393410',
    physicalAddress: 'Along Waiyaki Way, Opposite All Africa Conference of Churches',
    postalAddress: 'P.O. Box 14939 – 00800',
    region: 'Nairobi',
  },
  {
    name: 'Teryx Motor Services',
    contactPerson: 'John Wafula',
    email: 'teryxmotors@gmail.com',
    phone: '0720-700425/0733-700425',
    physicalAddress: 'Funzi Road Industrial Area',
    postalAddress: 'P. O. Box 2212-00202 Nairobi',
    region: 'Nairobi',
  },
  {
    name: 'Kibs Auto',
    contactPerson: 'Sisto Kibue',
    phone: '0720 – 782 309',
    physicalAddress: 'Southern Bypass, off Langata Road, Nairobi',
    region: 'Nairobi',
  },
  {
    name: 'Oserian Motor Services',
    contactPerson: 'P. Kigarde',
    phone: '0722 – 293601',
    physicalAddress: 'Outering Road – Donholm',
    postalAddress: 'P.O.Box 60541-00200 City Square',
    region: 'Nairobi',
  },
]

const assessors = [
  {
    name: 'Rally Assessors',
    contactPerson: 'Mr. Wahome',
    physicalAddress: 'Mombasa',
    region: 'Mombasa',
  },
  {
    name: 'Coslid Insurance Assessors',
    contactPerson: 'Mr. Karanja',
    physicalAddress: 'KCB Building, 2nd Floor, Jogoo Road',
    region: 'Nairobi',
  },
  {
    name: 'Integrated Motor Assessors',
    contactPerson: 'Mr. Mureithi',
    physicalAddress: 'New Cannon Towers, 3rd Floor, Mombasa',
    region: 'Mombasa',
  },
  {
    name: 'Kibmat Loss Assessors',
    contactPerson: 'Mr. George H. Matta',
    physicalAddress: 'Ambalal House, 8th Floor, South Wing, Mombasa',
    region: 'Mombasa',
  },
  {
    name: 'Diplomatic Accident Assessors',
    contactPerson: 'Mr. Njenga',
    postalAddress: 'Nakuru',
    region: 'Nakuru',
  },
  {
    name: 'Primedots Assessors',
    contactPerson: 'Mr. Kamau',
    physicalAddress: 'Coffee Plaza, 2nd Floor',
    region: 'Nairobi',
  },
  {
    name: 'Nordics Assessors',
    contactPerson: 'Mr. Kamau',
    physicalAddress: 'Nacico Plaza, 3rd Floor',
    region: 'Nairobi',
  },
]

const safetySurveyors = [
  {
    name: 'Safety Surveyors',
    contactPerson: 'Mr. Kigo',
    physicalAddress: 'Occidental House, Baricho Road',
    region: 'Nairobi',
  },
]

const doctors = [
  {
    name: 'Dr. D.O. Olima',
    contactPerson: 'Dr. D.O. Olima',
    phone: '(Office) 057 2024268 or 0735 457039',
    fax: '057 – 2024268',
    postalAddress: 'P.O. Box 1207- 40100, Kisumu',
    region: 'Kisumu',
  },
  {
    name: 'Dr. Z. Gaya',
    contactPerson: 'Dr. Z. Gaya',
    physicalAddress: 'K.V.D.A. Plaza Eldoret',
    region: 'Eldoret',
  },
  {
    name: 'Dr. Udayan Sheth',
    contactPerson: 'Dr. Udayan Sheth',
    phone: '(Office) 2313690 or (Resident) 2227994',
    physicalAddress: "Dr. Udayan R. Sheth Doctor's Plaza Aga Khan Hospital, 2nd Floor",
    postalAddress: 'P.O. Box 91027- 80100 Mombasa',
    region: 'Mombasa',
  },
  {
    name: 'Dr. Modi M. Y.',
    contactPerson: 'Dr. Modi M. Y.',
    phone: '(Office) 020-3746755 or 3662779 or 0722 – 527429 or (Residential) 4182383',
    physicalAddress: 'Aga Khan Hospital, Doctors Plaza, Room 129 Nairobi',
    region: 'Nairobi',
  },
  {
    name: 'Dr. Ashwin Madhiwala',
    contactPerson: 'Dr. Ashwin Madhiwala',
    phone: '242397',
    physicalAddress: 'Kenindia House Loita Street',
    postalAddress: 'P. O. Box 50825 Nairobi',
    region: 'Nairobi',
  },
]

function matchesQuery(item, query) {
  if (!query) return true
  const q = query.toLowerCase()
  if (typeof item === 'string') return item.toLowerCase().includes(q)
  return Object.values(item).some((val) => typeof val === 'string' && val.toLowerCase().includes(q))
}

function ProviderCard({ item }) {
  return (
    <article className="sp-card">
      <div className="sp-card-top">
        <h3 className="sp-card-name">{item.name}</h3>
        {item.region && <span className="sp-region-badge">{item.region}</span>}
      </div>
      {item.description && <p className="sp-card-desc">{item.description}</p>}
      <ul className="sp-details">
        {item.contactPerson && item.contactPerson !== item.name && (
          <li>
            <span className="sp-detail-label">Contact:</span>
            <span>{item.contactPerson}</span>
          </li>
        )}
        {item.phone && (
          <li>
            <span className="sp-detail-label">Phone:</span>
            <span>{item.phone}</span>
          </li>
        )}
        {item.email && (
          <li>
            <span className="sp-detail-label">Email:</span>
            <a href={`mailto:${item.email}`}>{item.email}</a>
          </li>
        )}
        {item.physicalAddress && (
          <li>
            <span className="sp-detail-label">Address:</span>
            <span>{item.physicalAddress}</span>
          </li>
        )}
        {item.postalAddress && (
          <li>
            <span className="sp-detail-label">Postal:</span>
            <span>{item.postalAddress}</span>
          </li>
        )}
        {item.fax && (
          <li>
            <span className="sp-detail-label">Fax:</span>
            <span>{item.fax}</span>
          </li>
        )}
      </ul>
    </article>
  )
}

const ServiceProviders = () => {
  const [query, setQuery] = useState('')
  const [openSection, setOpenSection] = useState(null)

  const toggleSection = (id) => {
    setOpenSection((prev) => (prev === id ? null : id))
  }

  useEffect(() => {
    if (window.location.hash === '#roadside-assistance') {
      const target = document.getElementById('roadside-assistance')
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150)
      }
    }
  }, [])

  const filtered = useMemo(
    () => ({
      dealerships: dealershipGarages.filter((item) => matchesQuery(item, query)),
      garages: garages.filter((item) => matchesQuery(item, query)),
      assessors: assessors.filter((item) => matchesQuery(item, query)),
      surveyors: safetySurveyors.filter((item) => matchesQuery(item, query)),
      doctors: doctors.filter((item) => matchesQuery(item, query)),
    }),
    [query]
  )

  const total =
    filtered.dealerships.length +
    filtered.garages.length +
    filtered.assessors.length +
    filtered.surveyors.length +
    filtered.doctors.length
  const hasResults = total > 0
  const show = (id) => filtered[id].length > 0
  const isOpen = (id) => Boolean(query.trim()) || openSection === id

  return (
    <section className="sp-page">
      <div className="sp-hero">
        <div className="sp-wrap">
          <div className="sp-hero-inner">
            <h1 className="sp-title">
              Our Service <span className="sp-title-accent">Provider Network</span>
            </h1>
            <div className="sp-title-rule" aria-hidden="true" />
            <p className="sp-subtitle">
              Find the relevant service provider to support you when you need it.
            </p>
            <div className="sp-search-box">
              <svg className="sp-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                className="sp-search-input"
                placeholder="Search by provider name, town, or address..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search service providers"
              />
              {query && (
                <button
                  type="button"
                  className="sp-search-clear"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="sp-wrap">
        <div id="roadside-assistance" className="sp-roadside">
          <div className="sp-roadside-card">
            <div className="sp-roadside-info">
              <div className="sp-roadside-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
                  <circle cx="7.5" cy="17.5" r="2.5" />
                  <circle cx="16.5" cy="17.5" r="2.5" />
                </svg>
              </div>
              <div>
                <h2>24/7 Roadside Assistance</h2>
                <p>
                  Nationwide emergency support for breakdowns, flat tires, battery jump-starts, fuel delivery, and towing services.
                </p>
              </div>
            </div>
            <div className="sp-roadside-actions">
              {roadsidePhones.map((phone) => (
                <a key={phone.e164} className="sp-call-pill" href={phone.tel}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.5 4.8h3.2l1.2 3.1-1.7 1.2a11.5 11.5 0 0 0 5.7 5.7l1.2-1.7 3.1 1.2v3.2a1.6 1.6 0 0 1-1.6 1.6A13.9 13.9 0 0 1 4.9 6.4a1.6 1.6 0 0 1 1.6-1.6Z"
                    />
                  </svg>
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {!hasResults && (
          <div className="sp-empty">
            <h3>No matching service providers</h3>
            <p>Try searching a different name, town (like Nairobi, Mombasa, Kisumu, Nakuru), or switch categories.</p>
            <button
              type="button"
              onClick={() => setQuery('')}
            >
              Reset filters
            </button>
          </div>
        )}

        {show('dealerships') && (
          <div className={`sp-accordion${isOpen('dealerships') ? ' is-open' : ''}`}>
            <button
              type="button"
              className="sp-accordion-trigger"
              aria-expanded={isOpen('dealerships')}
              onClick={() => toggleSection('dealerships')}
            >
              <span className="sp-accordion-title">Dealership Garages</span>
              <span className="sp-accordion-meta">
                <span className="sp-section-count">{filtered.dealerships.length} partners</span>
                <svg className="sp-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </button>
            {isOpen('dealerships') && (
              <div className="sp-accordion-body">
                <div className="sp-dealers-grid">
                  {filtered.dealerships.map((name) => (
                    <div key={name} className="sp-dealer-chip">
                      <span className="sp-dealer-dot" aria-hidden="true" />
                      <span>{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {show('garages') && (
          <div className={`sp-accordion${isOpen('garages') ? ' is-open' : ''}`}>
            <button
              type="button"
              className="sp-accordion-trigger"
              aria-expanded={isOpen('garages')}
              onClick={() => toggleSection('garages')}
            >
              <span className="sp-accordion-title">Approved Garages</span>
              <span className="sp-accordion-meta">
                <span className="sp-section-count">{filtered.garages.length} garages</span>
                <svg className="sp-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </button>
            {isOpen('garages') && (
              <div className="sp-accordion-body">
                <div className="sp-grid">
                  {filtered.garages.map((item) => (
                    <ProviderCard key={item.name} item={item} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {show('assessors') && (
          <div className={`sp-accordion${isOpen('assessors') ? ' is-open' : ''}`}>
            <button
              type="button"
              className="sp-accordion-trigger"
              aria-expanded={isOpen('assessors')}
              onClick={() => toggleSection('assessors')}
            >
              <span className="sp-accordion-title">Motor Assessors</span>
              <span className="sp-accordion-meta">
                <span className="sp-section-count">{filtered.assessors.length} assessors</span>
                <svg className="sp-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </button>
            {isOpen('assessors') && (
              <div className="sp-accordion-body">
                <div className="sp-grid">
                  {filtered.assessors.map((item) => (
                    <ProviderCard key={item.name} item={item} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {show('surveyors') && (
          <div className={`sp-accordion${isOpen('surveyors') ? ' is-open' : ''}`}>
            <button
              type="button"
              className="sp-accordion-trigger"
              aria-expanded={isOpen('surveyors')}
              onClick={() => toggleSection('surveyors')}
            >
              <span className="sp-accordion-title">Safety Surveyors</span>
              <span className="sp-accordion-meta">
                <span className="sp-section-count">{filtered.surveyors.length} surveyor</span>
                <svg className="sp-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </button>
            {isOpen('surveyors') && (
              <div className="sp-accordion-body">
                <div className="sp-grid">
                  {filtered.surveyors.map((item) => (
                    <ProviderCard key={item.name} item={item} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {show('doctors') && (
          <div className={`sp-accordion${isOpen('doctors') ? ' is-open' : ''}`}>
            <button
              type="button"
              className="sp-accordion-trigger"
              aria-expanded={isOpen('doctors')}
              onClick={() => toggleSection('doctors')}
            >
              <span className="sp-accordion-title">Panel Doctors</span>
              <span className="sp-accordion-meta">
                <span className="sp-section-count">{filtered.doctors.length} doctors</span>
                <svg className="sp-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </button>
            {isOpen('doctors') && (
              <div className="sp-accordion-body">
                <div className="sp-grid">
                  {filtered.doctors.map((item) => (
                    <ProviderCard key={item.name} item={item} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default ServiceProviders

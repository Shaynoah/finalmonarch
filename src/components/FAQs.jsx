import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { faqCategories, faqTeams } from '../data/faqs'
import { contact } from '../data/contact'
import './faqs.css'

const BANNER_SRC =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1920,h_700,q_auto,f_auto/v1795770579/Professional_FAQ_Question_Mark_Blocks_muktow.png'

const enrichPlainText = (text, keyPrefix) => {
  const withPortal = text.split(/(online quotation portal)/i).map((chunk, i) =>
    /online quotation portal/i.test(chunk) ? (
      <a
        key={`${keyPrefix}-portal-${i}`}
        href={contact.quotationPortal}
        target="_blank"
        rel="noopener noreferrer"
      >
        {chunk}
      </a>
    ) : (
      <React.Fragment key={`${keyPrefix}-plain-${i}`}>{chunk}</React.Fragment>
    )
  )

  return withPortal.flatMap((node, i) => {
    if (typeof node !== 'string') return [node]
    return node.split(/(\[Contact Us\]|Contact Us page)/i).map((chunk, j) =>
      /\[Contact Us\]|Contact Us page/i.test(chunk) ? (
        <Link key={`${keyPrefix}-contact-${i}-${j}`} to="/contact">
          Contact Us page
        </Link>
      ) : (
        <React.Fragment key={`${keyPrefix}-text-${i}-${j}`}>{chunk}</React.Fragment>
      )
    )
  })
}

const linkifyLine = (line, keyPrefix) => {
  const nodes = []
  const emailRe = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g
  let last = 0
  let match

  while ((match = emailRe.exec(line)) !== null) {
    if (match.index > last) {
      nodes.push(...enrichPlainText(line.slice(last, match.index), `${keyPrefix}-t${last}`))
    }
    nodes.push(
      <a key={`${keyPrefix}-mail-${match.index}`} href={`mailto:${match[1]}`}>
        {match[1]}
      </a>
    )
    last = match.index + match[0].length
  }

  if (last < line.length) {
    nodes.push(...enrichPlainText(line.slice(last), `${keyPrefix}-t${last}`))
  }

  return nodes
}

const AnswerBody = ({ answer }) => {
  const lines = answer.split('\n').map((l) => l.trim()).filter(Boolean)
  const isPaybill = lines.some((l) => /paybill/i.test(l))

  if (isPaybill) {
    const paybill = lines.find((l) => /paybill/i.test(l))?.replace(/paybill:\s*/i, '') || ''
    const account = lines.find((l) => /account number/i.test(l))?.replace(/account number:\s*/i, '') || ''
    return (
      <div className="faq-pay">
        <div className="faq-pay-row">
          <span>PayBill</span>
          <strong>{paybill}</strong>
        </div>
        <div className="faq-pay-row">
          <span>Account number</span>
          <strong>{account}</strong>
        </div>
      </div>
    )
  }

  return lines.map((line, i) => (
    <p key={i}>{linkifyLine(line, `a${i}`)}</p>
  ))
}

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
)

const ChevronIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

const FAQs = () => {
  const searchId = useId()
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(faqCategories[0].id)
  const [openKey, setOpenKey] = useState(null)
  const [bannerIn, setBannerIn] = useState(false)
  const listRef = useRef(null)
  const q = query.trim().toLowerCase()

  useEffect(() => {
    const id = requestAnimationFrame(() => setBannerIn(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const filtered = useMemo(() => {
    if (!q) {
      const cat = faqCategories.find((c) => c.id === activeCategory) || faqCategories[0]
      return [{ ...cat, items: cat.items.map((item, index) => ({ ...item, key: `${cat.id}-${index}` })) }]
    }

    return faqCategories
      .map((cat) => {
        const items = cat.items
          .map((item, index) => ({ ...item, key: `${cat.id}-${index}` }))
          .filter(
            (item) =>
              item.question.toLowerCase().includes(q) ||
              item.answer.toLowerCase().includes(q)
          )
        return items.length ? { ...cat, items } : null
      })
      .filter(Boolean)
  }, [q, activeCategory])

  const resultCount = filtered.reduce((n, c) => n + c.items.length, 0)
  const activeMeta = faqCategories.find((c) => c.id === activeCategory)

  useEffect(() => {
    setOpenKey(null)
  }, [activeCategory, q])

  const selectCategory = (id) => {
    setQuery('')
    setActiveCategory(id)
    requestAnimationFrame(() => {
      listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <section id="faqs" className="faq-page">
      <div className={`faq-banner${bannerIn ? ' is-in' : ''}`}>
        <img
          className="faq-banner-image"
          src={BANNER_SRC}
          alt=""
          loading="eager"
          decoding="async"
        />
        <div className="faq-banner-shade" aria-hidden="true" />
        <div className="faq-banner-content">
          <h1 className="faq-title">
            <span className="faq-title-line">Frequently asked</span>
            <span className="faq-title-accent">Questions</span>
          </h1>
        </div>
      </div>

      <div className="faq-body">
        <div className="faq-search-wrap">
          <label className="faq-search" htmlFor={searchId}>
            <SearchIcon />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by keyword — claim, payment, renewal, certificate…"
              autoComplete="off"
            />
            {query && (
              <button type="button" className="faq-search-clear" onClick={() => setQuery('')}>
                Clear
              </button>
            )}
          </label>
        </div>

        <div className="faq-shell">
          <aside className="faq-topics" aria-label="Browse by topic">
            <p className="faq-topics-label">Browse by topic</p>
            <nav className="faq-topic-list">
              {faqCategories.map((cat) => {
                const active = !q && activeCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`faq-topic ${active ? 'is-active' : ''}`}
                    onClick={() => selectCategory(cat.id)}
                    aria-current={active ? 'true' : undefined}
                  >
                    <span className="faq-topic-name">{cat.label}</span>
                  </button>
                )
              })}
            </nav>
          </aside>

          <div className="faq-main" ref={listRef}>
            <div className="faq-main-head">
              {q ? (
                <>
                  <h2>Search Results</h2>
                  <p>
                    {resultCount === 0
                      ? `No matches for “${query.trim()}”. Try another keyword or browse a topic.`
                      : `${resultCount} result${resultCount === 1 ? '' : 's'} for “${query.trim()}”`}
                  </p>
                </>
              ) : (
                <>
                  <h2>{activeMeta?.label}</h2>
                  <p>{activeMeta?.description}</p>
                </>
              )}
            </div>

            {filtered.map((cat) => (
              <div key={cat.id} className="faq-group">
                {q && <h3 className="faq-group-label">{cat.label}</h3>}

                <div className="faq-list">
                  {cat.items.map((item) => {
                    const open = openKey === item.key
                    return (
                      <div key={item.key} className={`faq-row ${open ? 'is-open' : ''}`}>
                        <button
                          type="button"
                          className="faq-q"
                          aria-expanded={open}
                          onClick={() => setOpenKey(open ? null : item.key)}
                        >
                          <span>{item.question}</span>
                          <span className="faq-chevron" aria-hidden="true">
                            <ChevronIcon />
                          </span>
                        </button>
                        <div className={`faq-a ${open ? 'is-open' : ''}`}>
                          <div className="faq-a-inner">
                            <AnswerBody answer={item.answer} />
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}

            {!q && activeCategory === 'support' && (
              <section className="faq-help" aria-labelledby="faq-help-title">
                <div className="faq-help-head">
                  <h2 id="faq-help-title">Still Need Assistance?</h2>
                  <p>
                    Can’t find what you’re looking for? Email the right team, or visit our{' '}
                    <Link to="/contact">Contact Us</Link> page.
                  </p>
                </div>

                <ul className="faq-team-list">
                  {faqTeams.map((team) => (
                    <li key={team.label} className="faq-team-row">
                      <div className="faq-team-copy">
                        <strong>{team.label}</strong>
                        <span>{team.detail}</span>
                      </div>
                      <div className="faq-team-mails">
                        {team.emails.map((email) => (
                          <a key={email} href={`mailto:${email}`}>
                            {email}
                          </a>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQs

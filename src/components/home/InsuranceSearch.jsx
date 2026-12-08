import { useEffect, useId, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { coverShortcuts, matchFinderItems } from './finderItems'

function Magnifier({ size }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M16.2 16.2L20.5 20.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function CoverIcon({ id }) {
  switch (id) {
    case 'private':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#c45c4a" d="M10 28.5h28l-2.2-8.2A4 4 0 0 0 31.9 17H16.1a4 4 0 0 0-3.9 3.3L10 28.5Z" />
          <path fill="#9a3f32" d="M10 28.5h28v3.2a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2v-3.2Z" />
          <circle cx="15.5" cy="33.5" r="3.2" fill="#2b3330" />
          <circle cx="32.5" cy="33.5" r="3.2" fill="#2b3330" />
          <circle cx="15.5" cy="33.5" r="1.2" fill="#d7dde0" />
          <circle cx="32.5" cy="33.5" r="1.2" fill="#d7dde0" />
          <path fill="#f0d5c8" d="M17 19.2h5.8v5.2H17zM25.2 19.2H31v5.2h-5.8z" />
        </svg>
      )
    case 'life':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path
            fill="#c45c4a"
            d="M24 38.5s-12.5-7.8-12.5-16.2A7.4 7.4 0 0 1 24 17.8a7.4 7.4 0 0 1 12.5 4.5C36.5 30.7 24 38.5 24 38.5Z"
          />
          <path fill="#f0d5c8" d="M24 21.2a4.2 4.2 0 0 0-4.1 3.4h8.2A4.2 4.2 0 0 0 24 21.2Z" />
        </svg>
      )
    case 'home':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#2f6fb2" d="M24 11 8.5 24.2h5.2V37h8.4V28.5h4.8V37h8.4V24.2h5.2L24 11Z" />
          <path fill="#d9ecff" d="M21.2 28.5h5.6V37h-5.6z" />
          <path fill="#f0c14b" d="M20.5 18.8h7v3.2h-7z" />
        </svg>
      )
    case 'bonds':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="12" y="13" width="24" height="28" rx="3" fill="#3d8f5f" />
          <path fill="#dff3e8" d="M16.5 18.5h15v2.4h-15zm0 5.2h15v2.4h-15zm0 5.2h10v2.4h-10z" />
          <circle cx="31" cy="33.5" r="4.2" fill="#c9a363" />
          <path fill="#f7e7c4" d="M29.2 33.5h3.6v1.4h-3.6z" />
        </svg>
      )
    case 'contact':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path
            fill="#c9a363"
            d="M16.2 14.5h15.6c1.7 0 3.1 1.4 3.1 3.1v8.8c0 1.7-1.4 3.1-3.1 3.1H24l-5.2 4.6v-4.6h-2.6c-1.7 0-3.1-1.4-3.1-3.1v-8.8c0-1.7 1.4-3.1 3.1-3.1Z"
          />
          <circle cx="19.8" cy="22" r="1.5" fill="#f7e7c4" />
          <circle cx="24" cy="22" r="1.5" fill="#f7e7c4" />
          <circle cx="28.2" cy="22" r="1.5" fill="#f7e7c4" />
        </svg>
      )
    case 'bimabot':
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="14" y="12" width="20" height="26" rx="4" fill="#5b4ea3" />
          <rect x="17" y="16" width="14" height="16" rx="2" fill="#efeaff" />
          <circle cx="20.5" cy="21" r="1.6" fill="#e35d6a" />
          <circle cx="24" cy="21" r="1.6" fill="#f0c14b" />
          <circle cx="27.5" cy="21" r="1.6" fill="#3d8f5f" />
          <circle cx="20.5" cy="25.5" r="1.6" fill="#2f6fb2" />
          <circle cx="24" cy="25.5" r="1.6" fill="#c45c4a" />
          <circle cx="27.5" cy="25.5" r="1.6" fill="#5b4ea3" />
          <rect x="21" y="34.5" width="6" height="1.8" rx="0.9" fill="#efeaff" />
        </svg>
      )
    default:
      return null
  }
}

function ResultLink({ item, onKeyDown, linkRef }) {
  const inner = (
    <>
      <span>{item.title}</span>
      <span className="finder-pill">{item.category}</span>
    </>
  )
  if (item.external || item.href.startsWith('http')) {
    return (
      <a
        ref={linkRef}
        className="finder-result"
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onKeyDown={onKeyDown}
      >
        {inner}
      </a>
    )
  }
  return (
    <Link ref={linkRef} className="finder-result" to={item.href} onKeyDown={onKeyDown}>
      {inner}
    </Link>
  )
}

export default function InsuranceSearch() {
  const navigate = useNavigate()
  const inputId = useId()
  const formRef = useRef(null)
  const inputRef = useRef(null)
  const resultRefs = useRef([])
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const results = matchFinderItems(query)
  const words = query.toLowerCase().split(/\s+/).filter((word) => word.replace(/[-–—]/g, '').length > 1)
  const showResults = open && words.length > 0

  useEffect(() => {
    const close = (event) => {
      if (!formRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [])

  const go = (item) => {
    setOpen(false)
    if (!item) return
    if (item.external || item.href.startsWith('http')) {
      window.open(item.href, '_blank', 'noopener,noreferrer')
      return
    }
    navigate(item.href)
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (!query.trim()) {
      inputRef.current?.focus()
      return
    }
    if (results[0]) go(results[0])
  }

  const onInputKeyDown = (event) => {
    if (event.key === 'ArrowDown' && showResults && results.length) {
      event.preventDefault()
      resultRefs.current[0]?.focus()
    }
    if (event.key === 'Escape') {
      setQuery('')
      setOpen(false)
    }
  }

  const onResultKeyDown = (event, index) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      resultRefs.current[index + 1]?.focus()
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (index === 0) inputRef.current?.focus()
      else resultRefs.current[index - 1]?.focus()
    }
    if (event.key === 'Escape') {
      setQuery('')
      setOpen(false)
      inputRef.current?.focus()
    }
  }

  const status = !words.length
    ? ''
    : results.length === 1
      ? '1 result'
      : results.length
        ? `${results.length} results`
        : `No results for “${query.trim()}”`

  return (
    <section className="finder">
      <div className="finder-card">
        <header className="finder-head">
          <h2>How can we help you?</h2>
        </header>

        <form
          ref={formRef}
          className="finder-form"
          role="search"
          action="/search"
          method="get"
          onSubmit={onSubmit}
        >
          <label className="visually-hidden" htmlFor={inputId}>Search the Monarch website</label>
          <div className="finder-field">
            <span className="finder-icon" aria-hidden="true">
              <Magnifier size={22} />
            </span>
            <span className="finder-divider" aria-hidden="true" />
            <input
              ref={inputRef}
              id={inputId}
              className="finder-input"
              type="search"
              name="q"
              value={query}
              placeholder="Search for a product or service..."
              autoComplete="off"
              aria-expanded={showResults}
              aria-controls="finder-results"
              onChange={(event) => {
                setQuery(event.target.value)
                setOpen(true)
              }}
              onFocus={() => {
                if (words.length) setOpen(true)
              }}
              onKeyDown={onInputKeyDown}
            />
            {query ? (
              <button
                type="button"
                className="finder-clear"
                aria-label="Clear search"
                onClick={() => {
                  setQuery('')
                  setOpen(false)
                  inputRef.current?.focus()
                }}
              >
                ×
              </button>
            ) : null}
            <button type="submit" className="finder-submit">
              <Magnifier size={20} />
              <span>Search</span>
            </button>
          </div>

          {showResults ? (
            <div className="finder-results" id="finder-results">
              {results.length === 0 ? (
                <p className="finder-empty">{`No results for “${query.trim()}”. Try a product name, or call us on 0724 635 700.`}</p>
              ) : (
                <ul>
                  {results.map((item, index) => (
                    <li key={`${item.href}-${item.title}`}>
                      <ResultLink
                        item={item}
                        linkRef={(node) => { resultRefs.current[index] = node }}
                        onKeyDown={(event) => onResultKeyDown(event, index)}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}
          <p className="visually-hidden" aria-live="polite">{status}</p>
        </form>

        <nav className="finder-covers" aria-label="Quick help options">
          <p className="finder-covers-label">Popular options</p>
          <ul className="finder-covers-list">
            {coverShortcuts.map((item) => {
              const inner = (
                <>
                  <span className="finder-cover-icon">
                    <CoverIcon id={item.id} />
                  </span>
                  <span className="finder-cover-text">{item.label}</span>
                </>
              )
              return (
                <li key={item.id}>
                  {item.external ? (
                    <a
                      className="finder-cover"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link className="finder-cover" to={item.href}>
                      {inner}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </section>
  )
}

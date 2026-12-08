import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { contact } from '../data/contact'
import './bimaBotPromo.css'

const STORAGE_KEY = 'monarch_bimabot_promo_v3'
const SHOW_DELAY_MS = 5000
const PROMO_CAR =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1200,h_900,q_auto,f_auto/v1796028498/Silver_SUV_at_Sunset_Overlook_kzgcfm.png'

const QUIET_PREFIXES = ['/report-claim', '/get-a-quote', '/forms']

function isQuietPath(pathname) {
  return QUIET_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
}

const BoltIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M13 2 4 13.5h6.5L9.5 22 20 10.5h-6.5L13 2Z" />
  </svg>
)

const CartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.5 5.5h2l1.6 9.2a1.6 1.6 0 0 0 1.6 1.3h7.8a1.6 1.6 0 0 0 1.55-1.2L19.5 8H7"
    />
    <circle cx="10" cy="19" r="1.2" fill="currentColor" />
    <circle cx="16.5" cy="19" r="1.2" fill="currentColor" />
    <path fill="none" stroke="#0e4a33" strokeWidth="2" strokeLinecap="round" d="m15.2 9.2 1.3 1.3 2.6-2.7" />
  </svg>
)

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path className="bima-clock-hand" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M12 8v4.4l2.8 1.8" />
  </svg>
)

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 12h12M13 6l6 6-6 6" />
  </svg>
)

const features = [
  { key: 'quotes', label: 'Quick Quotes', Icon: BoltIcon },
  { key: 'purchase', label: 'Instant Purchase', Icon: CartIcon },
  { key: 'queues', label: 'No Queues', Icon: ClockIcon },
]

export default function BimaBotPromo() {
  const { pathname } = useLocation()
  const titleId = useId()
  const descId = useId()
  const closeRef = useRef(null)
  const [visible, setVisible] = useState(false)

  const dismiss = () => {
    setVisible(false)
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    if (isQuietPath(pathname)) {
      setVisible(false)
      return undefined
    }

    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') return undefined
    } catch {
      /* ignore */
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const delay = reduce ? 0 : SHOW_DELAY_MS
    const timer = window.setTimeout(() => setVisible(true), delay)
    return () => window.clearTimeout(timer)
  }, [pathname])

  useEffect(() => {
    if (!visible) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') dismiss()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div className="bima-promo-root" role="presentation">
      <button type="button" className="bima-promo-backdrop" aria-label="Dismiss Bima Bot offer" onClick={dismiss} />
      <div
        className="bima-promo"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
      >
        <span className="bima-promo-glow bima-promo-glow-tl" aria-hidden="true" />
        <span className="bima-promo-glow bima-promo-glow-br" aria-hidden="true" />
        <span className="bima-promo-wave bima-promo-wave-tl" aria-hidden="true" />
        <span className="bima-promo-wave bima-promo-wave-br" aria-hidden="true" />

        <button
          type="button"
          className="bima-promo-close"
          ref={closeRef}
          onClick={dismiss}
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="bima-promo-visual">
          <img
            className="bima-promo-photo"
            src={PROMO_CAR}
            alt=""
            width="1200"
            height="900"
          />
          <span className="bima-promo-fade" aria-hidden="true" />
          <span className="bima-promo-shine" aria-hidden="true" />
        </div>

        <div className="bima-promo-body">
          <div className="bima-promo-heading bima-anim" style={{ '--i': 0 }}>
            <h2 id={titleId} className="bima-promo-brand">
              Bima Bot
            </h2>
          </div>

          <p className="bima-promo-title bima-anim" style={{ '--i': 1 }}>
            Get cover in <span className="bima-promo-pill">minutes</span>
          </p>

          <p id={descId} className="bima-promo-text bima-anim" style={{ '--i': 2 }}>
            Buy insurance online with Bima Bot — quick quotes, instant purchase, no queues.
          </p>

          <ul className="bima-promo-features">
            {features.map(({ key, label, Icon }, index) => (
              <li key={key} className="bima-anim" style={{ '--i': 3 + index }}>
                <span className="bima-promo-feature-icon">
                  <Icon />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <div className="bima-promo-actions bima-anim" style={{ '--i': 6 }}>
            <a
              className="bima-promo-cta"
              href={contact.bimaBot}
              target="_blank"
              rel="noopener noreferrer"
              onClick={dismiss}
            >
              <span className="bima-promo-cta-label">Buy Now</span>
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

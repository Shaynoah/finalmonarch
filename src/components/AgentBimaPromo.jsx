import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { contact, headOffice } from '../data/contact'
import './agentBimaPromo.css'

const STORAGE_KEY = 'monarch_bima_bot_promo_poster_v1'
const SHOW_DELAY_MS = 1800
const POSTER =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto,f_auto/v1796716220/Bima_Portal_Original_Logo_QR_1_y3uwm2.png'

const QUIET_PREFIXES = ['/report-claim', '/get-a-quote', '/forms']

const phone = headOffice.phones.find((entry) => entry.main) || headOffice.phones[0]

function isQuietPath(pathname) {
  return QUIET_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
}

export default function AgentBimaPromo() {
  const { pathname } = useLocation()
  const titleId = useId()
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
    const timer = window.setTimeout(() => setVisible(true), reduce ? 0 : SHOW_DELAY_MS)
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
    <div className="abp-root" role="presentation">
      <button type="button" className="abp-backdrop" aria-label="Dismiss Bima Bot promo" onClick={dismiss} />

      <div className="abp-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <button
          type="button"
          className="abp-close"
          ref={closeRef}
          onClick={dismiss}
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <a
          className="abp-poster-link"
          href={contact.bimaBot}
          target="_blank"
          rel="noopener noreferrer"
          onClick={dismiss}
        >
          <img
            className="abp-poster"
            src={POSTER}
            alt="Bima Bot — buy insurance cover online with The Monarch Insurance. Open bima.monarchinsurance.co.ke"
            width="1080"
            height="1350"
          />
          <span className="abp-sr-only" id={titleId}>
            Bima Bot
          </span>
        </a>

        <div className="abp-footer">
          <a className="abp-phone" href={phone.tel}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.5 4.8h3.2l1.2 3.1-1.7 1.2a11.5 11.5 0 0 0 5.7 5.7l1.2-1.7 3.1 1.2v3.2a1.6 1.6 0 0 1-1.6 1.6A13.9 13.9 0 0 1 4.9 6.4a1.6 1.6 0 0 1 1.6-1.6Z"
              />
            </svg>
            <span>{phone.display}</span>
          </a>

          <a
            className="abp-cta"
            href={contact.bimaBot}
            target="_blank"
            rel="noopener noreferrer"
            onClick={dismiss}
          >
            Buy cover
          </a>
        </div>
      </div>
    </div>
  )
}

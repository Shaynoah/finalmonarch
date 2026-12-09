import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { contact, headOffice } from '../data/contact'
import './agentBimaPromo.css'

const STORAGE_KEY = 'monarch_bima_bot_promo_poster_v1'
const SHOW_DELAY_MS = 1800
const POSTER =
  'https://res.cloudinary.com/diozv0xm2/image/upload/v1796820965/pops_rt9yel.jpg'

const phone = headOffice.phones.find((entry) => entry.main) || headOffice.phones[0]

export default function AgentBimaPromo() {
  const { pathname } = useLocation()
  const titleId = useId()
  const closeRef = useRef(null)
  const [visible, setVisible] = useState(false)

  const dismiss = () => {
    setVisible(false)
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    if (pathname !== '/') {
      setVisible(false)
      return undefined
    }

    try {
      if (localStorage.getItem(STORAGE_KEY) === '1') return undefined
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
          <a
            className="abp-cta"
            href={contact.bimaBot}
            target="_blank"
            rel="noopener noreferrer"
            onClick={dismiss}
          >
            Buy Now
          </a>
          <p className="abp-speak">
            Prefer to speak to someone?{' '}
            <a className="abp-phone" href={phone.tel}>
              {phone.display}
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

import React, { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORY_COPY, POLICY_VERSION } from '../data/cookies'
import {
  acceptAllChoices,
  blankChoices,
  CONSENT_EVENT,
  getConsent,
  openCookieSettings,
  OPEN_PREFERENCES_EVENT,
  setConsent,
} from '../lib/consent'
import { applyThirdPartyConsent } from '../lib/thirdParty'

const OPTIONAL = ['preferences', 'analytics', 'marketing', 'embeds']

const focusableSelector = 'button:not([disabled]), a[href], [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'

const CookieConsent = () => {
  const titleId = useId()
  const bannerRef = useRef(null)
  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [bannerOpen, setBannerOpen] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [draft, setDraft] = useState(blankChoices)

  useEffect(() => {
    const stored = getConsent()
    applyThirdPartyConsent(stored)
    setBannerOpen(!stored || stored.v !== POLICY_VERSION)
    setReady(true)
    const onConsent = () => setBannerOpen(false)
    const onOpen = () => {
      openerRef.current = document.activeElement
      const current = getConsent()
      setDraft(current ? {
        preferences: current.preferences,
        analytics: current.analytics,
        marketing: current.marketing,
        embeds: current.embeds,
      } : blankChoices())
      setDialogOpen(true)
    }
    window.addEventListener(CONSENT_EVENT, onConsent)
    window.addEventListener(OPEN_PREFERENCES_EVENT, onOpen)
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsent)
      window.removeEventListener(OPEN_PREFERENCES_EVENT, onOpen)
    }
  }, [])

  useEffect(() => {
    if (!bannerOpen || !bannerRef.current) {
      document.body.classList.remove('cookie-banner-open')
      document.documentElement.style.removeProperty('--cookie-banner-offset')
      return undefined
    }
    const node = bannerRef.current
    const apply = () => {
      document.body.classList.add('cookie-banner-open')
      document.documentElement.style.setProperty('--cookie-banner-offset', `${node.offsetHeight + 24}px`)
    }
    apply()
    const observer = new ResizeObserver(apply)
    observer.observe(node)
    return () => {
      observer.disconnect()
      document.body.classList.remove('cookie-banner-open')
      document.documentElement.style.removeProperty('--cookie-banner-offset')
    }
  }, [bannerOpen])

  useEffect(() => {
    if (!dialogOpen) return undefined
    const dialog = dialogRef.current
    const previous = openerRef.current
    const focusables = () => [...dialog.querySelectorAll(focusableSelector)]
    const first = focusables()[0]
    first?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setDialogOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      if (!items.length) return
      const firstItem = items[0]
      const lastItem = items[items.length - 1]
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault()
        lastItem.focus()
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault()
        firstItem.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      if (previous && typeof previous.focus === 'function') previous.focus()
    }
  }, [dialogOpen])

  const choose = (choices) => {
    setConsent(choices)
    setDialogOpen(false)
  }

  if (!ready) return null

  return (
    <>
      {bannerOpen && (
        <div className="cookie-banner-wrap">
          <section className="cookie-banner" ref={bannerRef} aria-label="Cookie consent">
            <p>
              Essential cookies help our website work properly. With your permission, we also use cookies &amp; similar technologies for maps, analytics &amp; marketing. You can accept, reject or customize your preferences at any time.{' '}
              <Link to="/cookie-policy">Cookie Policy</Link>
            </p>
            <div className="cookie-banner-actions">
              <button type="button" className="cookie-btn cookie-btn-solid" onClick={() => choose(acceptAllChoices())}>Accept all</button>
              <button type="button" className="cookie-btn cookie-btn-line" onClick={() => choose(blankChoices())}>Reject all</button>
              <button type="button" className="cookie-btn cookie-btn-line" onClick={openCookieSettings}>Manage preferences</button>
            </div>
          </section>
        </div>
      )}
      {dialogOpen && (
        <div className="cookie-dialog-backdrop" onClick={() => setDialogOpen(false)}>
          <div
            className="cookie-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            ref={dialogRef}
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id={titleId}>Cookie settings</h2>
            <p className="cookie-dialog-lead">Choose which optional cookies this browser may use. Strictly necessary cookies stay on.</p>
            <ul className="cookie-switches">
              <li>
                <div>
                  <p>{CATEGORY_COPY.necessary.label}</p>
                  <span>{CATEGORY_COPY.necessary.detail}</span>
                </div>
                <button type="button" className="cookie-switch is-on" role="switch" aria-checked="true" aria-disabled="true" aria-label="Strictly necessary, on and locked" onClick={(event) => event.preventDefault()}>
                  <span className="cookie-switch-knob" />
                  <span className="visually-hidden">On, locked</span>
                </button>
              </li>
              {OPTIONAL.map((category) => (
                <li key={category}>
                  <div>
                    <p>{CATEGORY_COPY[category].label}</p>
                    <span>{CATEGORY_COPY[category].detail}</span>
                  </div>
                  <button
                    type="button"
                    className={`cookie-switch${draft[category] ? ' is-on' : ''}`}
                    role="switch"
                    aria-checked={draft[category]}
                    aria-label={`${CATEGORY_COPY[category].label}, ${draft[category] ? 'on' : 'off'}`}
                    onClick={() => setDraft((current) => ({ ...current, [category]: !current[category] }))}
                  >
                    <span className="cookie-switch-knob" />
                    <span className="visually-hidden">{draft[category] ? 'On' : 'Off'}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="cookie-dialog-actions">
              <button type="button" className="cookie-btn cookie-btn-solid" onClick={() => choose(draft)}>Save choices</button>
              <button type="button" className="cookie-btn cookie-btn-line" onClick={() => choose(acceptAllChoices())}>Accept all</button>
              <button type="button" className="cookie-btn cookie-btn-line" onClick={() => choose(blankChoices())}>Reject all</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default CookieConsent

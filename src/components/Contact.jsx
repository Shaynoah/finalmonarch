import React, { useEffect, useId, useRef, useState } from 'react'
import { allowEmbeds, useConsent } from '../lib/consent'
import { Helmet } from 'react-helmet-async'
import OptionalTurnstile from './OptionalTurnstile'
import campaignPoster from '../assets/monarch-campaign-globe.webp'
import {
  branches,
  buildContactSchema,
  contact,
  directionsUrl,
  headOffice,
  mapEmbedUrl,
  mapsSearchUrl,
  submitContact,
  whatsAppLink,
} from '../data/contact'

const captchaRequired = Boolean(import.meta.env.VITE_TURNSTILE_SITE_KEY)
const MESSAGE_LIMIT = 1000
const CONTACT_BANNER =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1920,h_700,q_auto,f_auto/v1795773399/Nairobi_Skyline_at_Golden_Hour_ggaxzk.png'

const emptyForm = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  message: '',
  companyWebsite: '',
}

const fieldError = (key, form) => {
  if (key === 'firstName' && form.firstName.trim().length < 2) return 'Enter your first name.'
  if (key === 'lastName' && form.lastName.trim().length < 2) return 'Enter your last name.'
  if (key === 'message' && form.message.trim().length < 2) return 'Tell us what you need.'
  if (key === 'message' && form.message.length > MESSAGE_LIMIT) return 'Keep the message to 1,000 characters.'
  return ''
}

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const WhatsAppIcon = () => (
  <svg className="cp-wa-logo" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
    <path d="m22 6-10 7L2 6" />
  </svg>
)

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

const Contact = () => {
  const uid = useId()
  const successRef = useRef(null)
  const consent = useConsent()
  const [mapOnce, setMapOnce] = useState(false)
  const [openBranch, setOpenBranch] = useState(headOffice.id)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitState, setSubmitState] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [captchaToken, setCaptchaToken] = useState(null)
  const [turnstileKey, setTurnstileKey] = useState(0)

  const selected = branches.find((branch) => branch.id === openBranch) || headOffice
  const mainPhone = headOffice.phones.find((entry) => entry.main) || headOffice.phones[0]
  const otherPhones = headOffice.phones.filter((entry) => entry !== mainPhone)
  const showMap = mapOnce || Boolean(consent?.embeds)

  useEffect(() => {
    if (submitState === 'success') successRef.current?.focus()
  }, [submitState])

  const update = (key, value) => {
    const next = { ...form, [key]: value }
    setForm(next)
    if (errors[key]) {
      const message = fieldError(key, next)
      setErrors((current) => {
        const copy = { ...current }
        if (message) copy[key] = message
        else delete copy[key]
        return copy
      })
    }
  }

  const blur = (key) => {
    const message = fieldError(key, form)
    setErrors((current) => {
      const copy = { ...current }
      if (message) copy[key] = message
      else delete copy[key]
      return copy
    })
  }

  const growMessage = (event) => {
    const field = event.target
    field.style.height = 'auto'
    field.style.height = `${field.scrollHeight}px`
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    ;['firstName', 'lastName', 'message'].forEach((key) => {
      const message = fieldError(key, form)
      if (message) nextErrors[key] = message
    })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0]
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }

    if (form.companyWebsite) {
      setSubmitState('success')
      return
    }

    if (captchaRequired && !captchaToken) {
      setSubmitState('error')
      setErrorMessage('Complete the security check, then send the message again.')
      return
    }

    setSubmitState('sending')
    setErrorMessage('')
    try {
      await submitContact({
        name: `${form.firstName.trim()} ${form.lastName.trim()}`,
        email: form.email.trim(),
        phone: form.phone.trim(),
        subject: 'Website enquiry',
        message: form.message.trim(),
        ...(captchaToken ? { captchaToken } : {}),
      })
      setSubmitState('success')
      setCaptchaToken(null)
      setTurnstileKey((key) => key + 1)
    } catch (error) {
      setSubmitState('error')
      setErrorMessage(error?.message || 'The message could not be sent. Your details are still here.')
    }
  }

  const resetForm = () => {
    setForm(emptyForm)
    setErrors({})
    setSubmitState('idle')
    setErrorMessage('')
  }

  return (
    <div className="cp">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(buildContactSchema())}</script>
      </Helmet>

      <div className="cp-banner">
        <img
          className="cp-banner-image"
          src={CONTACT_BANNER}
          alt=""
          loading="eager"
          decoding="async"
        />
        <div className="cp-banner-shade" aria-hidden="true" />
        <div className="cp-banner-content">
          <h1 className="cp-banner-title">
            <span className="cp-banner-accent">Contact Us</span>
          </h1>
        </div>
      </div>

      <section className="cp-connect" aria-labelledby="cp-message-title">
        <div className="cp-wrap">
          <div className="cp-duo">
            <figure className="cp-poster">
              <img
                src={campaignPoster}
                alt="A Friend for Life — Monarch protecting what matters across Kenya"
                width="1600"
                height="1239"
                loading="eager"
                decoding="async"
              />
            </figure>

            <div className="cp-message-panel">
              <header className="cp-message-copy">
                <h2 id="cp-message-title">Get in Touch</h2>
                <p>How can we assist you today?</p>
              </header>

              <div className="cp-form-card">
                {submitState === 'success' ? (
                  <div className="cp-success" role="status" tabIndex={-1} ref={successRef}>
                    <span className="cp-success-icon"><CheckIcon /></span>
                    <h3>Message sent</h3>
                    <p>We’ll be in touch.</p>
                    <button type="button" className="cp-button cp-button-outline" onClick={resetForm}>
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form className="cp-form" onSubmit={handleSubmit} noValidate>
                    <div className="cp-fields">
                      <div className="cp-field">
                        <label htmlFor={`${uid}-firstName`}>First name</label>
                        <input
                          id={`${uid}-firstName`}
                          name="firstName"
                          autoComplete="given-name"
                          value={form.firstName}
                          aria-invalid={Boolean(errors.firstName)}
                          aria-describedby={errors.firstName ? `${uid}-firstName-error` : undefined}
                          onChange={(event) => update('firstName', event.target.value)}
                          onBlur={() => blur('firstName')}
                        />
                        {errors.firstName ? <p id={`${uid}-firstName-error`} className="cp-error">{errors.firstName}</p> : null}
                      </div>
                      <div className="cp-field">
                        <label htmlFor={`${uid}-lastName`}>Last name</label>
                        <input
                          id={`${uid}-lastName`}
                          name="lastName"
                          autoComplete="family-name"
                          value={form.lastName}
                          aria-invalid={Boolean(errors.lastName)}
                          aria-describedby={errors.lastName ? `${uid}-lastName-error` : undefined}
                          onChange={(event) => update('lastName', event.target.value)}
                          onBlur={() => blur('lastName')}
                        />
                        {errors.lastName ? <p id={`${uid}-lastName-error`} className="cp-error">{errors.lastName}</p> : null}
                      </div>
                      <div className="cp-field">
                        <label htmlFor={`${uid}-email`}>Email address</label>
                        <input
                          id={`${uid}-email`}
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(event) => update('email', event.target.value)}
                        />
                      </div>
                      <div className="cp-field">
                        <label htmlFor={`${uid}-phone`}>Phone number</label>
                        <input
                          id={`${uid}-phone`}
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(event) => update('phone', event.target.value)}
                        />
                      </div>
                    </div>

                    <div className="cp-field cp-field-full">
                      <label htmlFor={`${uid}-message`}>Message</label>
                      <textarea
                        id={`${uid}-message`}
                        name="message"
                        rows={5}
                        maxLength={MESSAGE_LIMIT}
                        value={form.message}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? `${uid}-message-error` : undefined}
                        onChange={(event) => {
                          update('message', event.target.value.slice(0, MESSAGE_LIMIT))
                          growMessage(event)
                        }}
                        onBlur={() => blur('message')}
                      />
                      {errors.message ? <p id={`${uid}-message-error`} className="cp-error">{errors.message}</p> : null}
                    </div>

                    <div className="cp-honeypot" aria-hidden="true">
                      <label htmlFor={`${uid}-website`}>Company website</label>
                      <input
                        id={`${uid}-website`}
                        name="companyWebsite"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.companyWebsite}
                        onChange={(event) => update('companyWebsite', event.target.value)}
                      />
                    </div>

                    {submitState === 'error' ? (
                      <p className="cp-error" role="alert">{errorMessage}</p>
                    ) : null}

                    <OptionalTurnstile key={turnstileKey} onTokenChange={setCaptchaToken} />

                    <div className="cp-form-actions">
                      <button type="submit" className="cp-button cp-button-green" disabled={submitState === 'sending'}>
                        {submitState === 'sending' ? 'Sending…' : 'Send Message'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="cp-reach-row" aria-label="Ways to reach us">
            <article className="cp-reach-card">
              <span className="cp-reach-icon"><PhoneIcon /></span>
              <div>
                <p className="cp-reach-title">Call Us</p>
                <a href={mainPhone.tel}>{mainPhone.display}</a>
                {otherPhones.slice(0, 1).map((entry) => (
                  <a key={entry.e164} href={entry.tel}>{entry.display}</a>
                ))}
              </div>
            </article>

            <a className="cp-reach-card" href={`mailto:${contact.email}`}>
              <span className="cp-reach-icon"><MailIcon /></span>
              <div>
                <p className="cp-reach-title">Email Us</p>
                <span>{contact.email}</span>
              </div>
            </a>

            <a className="cp-reach-card" href="#branches">
              <span className="cp-reach-icon"><PinIcon /></span>
              <div>
                <p className="cp-reach-title">Visit Us</p>
                {branches.map((branch) => (
                  <span key={branch.id}>
                    {branch.id === 'nairobi' ? 'Head Office' : branch.city}: {branch.addressLines[0]}
                  </span>
                ))}
              </div>
            </a>

            <a
              className="cp-reach-card"
              href={whatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="cp-reach-icon"><WhatsAppIcon /></span>
              <div>
                <p className="cp-reach-title">WhatsApp</p>
                <span>{contact.whatsappDisplay}</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section id="branches" className="cp-branches">
        <div className="cp-wrap">
          <h2>Our Branches</h2>
          <p>Choose a branch for its address, phone numbers, hours and directions.</p>
          <div className="cp-branch-layout">
            <div className="cp-branch-list">
              {branches.map((branch) => {
                const open = branch.id === selected.id
                return (
                  <article key={branch.id} className={`cp-branch cp-branch-${branch.id} ${open ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="cp-branch-toggle"
                      aria-expanded={open}
                      onClick={() => setOpenBranch(branch.id)}
                    >
                      <span>
                        <span className="cp-branch-city">{branch.city}</span>
                        <span className="cp-branch-name">{branch.name}</span>
                      </span>
                    </button>
                    {open ? (
                      <div className="cp-branch-panel">
                        <p className="cp-address">
                          {branch.addressLines.map((line) => (
                            <span key={line}>{line}</span>
                          ))}
                        </p>
                        {branch.postalLine ? <p className="cp-postal">{branch.postalLine}</p> : null}
                        <div className="cp-branch-phones">
                          {branch.phones.map((entry) => (
                            <p key={entry.e164}>
                              <a href={entry.tel}>{entry.display}</a>
                            </p>
                          ))}
                        </div>
                        <div className="cp-hours">
                          <p className="cp-hours-title">Office hours</p>
                          {contact.officeHours.map((row) => (
                            <p key={row.days}>
                              <span>{row.days}</span>
                              <span>{row.time}</span>
                            </p>
                          ))}
                          <p className="cp-hours-note">{contact.hoursNote}</p>
                        </div>
                        <div className="cp-branch-actions">
                          <a
                            className={`cp-button ${branch.id === 'nairobi' ? 'cp-button-gold' : ''}`}
                            href={(branch.phones.find((entry) => entry.main) || branch.phones[0]).tel}
                          >
                            <PhoneIcon /> Call
                          </a>
                          <a
                            className={`cp-button ${branch.id === 'nairobi' ? 'cp-button-ghost' : 'cp-button-outline'}`}
                            href={directionsUrl(branch.mapQuery)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Get directions
                          </a>
                        </div>
                      </div>
                    ) : null}
                  </article>
                )
              })}
            </div>

            <div className="cp-map">
              {showMap ? (
                <>
                  <iframe
                    key={selected.id}
                    title={`Map of ${selected.mapLabel}`}
                    src={mapEmbedUrl(selected.mapQuery)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className={`cp-map-card cp-map-${selected.id}`}>
                    <p className="cp-map-label">{selected.mapLabel}</p>
                    <p className="cp-map-address">{selected.addressLines.join(', ')}</p>
                    <a href={mapsSearchUrl(selected.mapQuery)} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
                  </div>
                </>
              ) : (
                <div className="cp-map-consent">
                  <div className="cp-map-consent-card">
                    <p>This map is provided by Google and sets cookies.</p>
                    <div className="cp-map-consent-actions">
                      <button type="button" className="cookie-btn cookie-btn-line" onClick={() => setMapOnce(true)}>Load map</button>
                      <button type="button" className="cookie-btn cookie-btn-solid" onClick={allowEmbeds}>Allow maps</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

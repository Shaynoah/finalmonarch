import React from 'react'
import { Link } from 'react-router-dom'
import { contact, branches } from '../../data/contact'
import './productPage.css'

const mainPhone =
  branches.find((branch) => branch.id === 'nairobi')?.phones.find((entry) => entry.main) ||
  branches[0]?.phones[0]

function FormIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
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

/**
 * Shared product detail page shell.
 * Opening paragraphs sit with the image first; benefit lists follow below.
 */
export default function ProductPageLayout({
  badge,
  title,
  subtitle,
  introHeading,
  description,
  listTitle,
  listIntro,
  items = [],
  image,
  imageAlt = '',
  panelTitle,
  panelText,
  formHref,
  formLabel = 'Application Form',
  showClaimLink = false,
  children,
}) {
  const paragraphs = Array.isArray(description) ? description : description ? [description] : []
  const hasList = items.length > 0
  const hasSpotlight = Boolean(image)
  const showPanelTitle = panelTitle && panelTitle !== paragraphs[0]

  // Prefer the product name in the banner (badge), falling back to title.
  // If title is a marketing slogan (not the same as the product name), show it under the name.
  const badgeText = (badge || '').trim()
  const titleText = (title || '').trim()
  const badgeLower = badgeText.toLowerCase()
  const titleLower = titleText.toLowerCase()
  const titleIsProductName =
    !badgeText ||
    !titleText ||
    titleLower === badgeLower ||
    titleLower.includes(badgeLower) ||
    badgeLower.includes(titleLower)
  const heading = titleIsProductName
    ? titleText.length >= badgeText.length
      ? titleText || badgeText
      : badgeText || titleText
    : badgeText || titleText
  const tagline = !titleIsProductName && titleText && titleText !== heading ? titleText : null
  const support = subtitle && subtitle !== heading && subtitle !== tagline ? subtitle : null

  return (
    <article className="pp-page">
      <header className="pp-hero">
        <div className="pp-wrap pp-hero-inner">
          <h1>{heading}</h1>
          {tagline ? <p className="pp-tagline">{tagline}</p> : null}
          {support ? <p className="pp-subtitle">{support}</p> : null}
        </div>
      </header>

      <div className="pp-wrap pp-body">
        {hasSpotlight ? (
          <section className="pp-spotlight" aria-label="Policy overview">
            <div className="pp-spotlight-media">
              <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
            </div>
            <div className="pp-spotlight-copy">
              {introHeading ? <h2 className="pp-intro-heading">{introHeading}</h2> : null}
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {showPanelTitle || (panelText && panelText !== paragraphs[0]) ? (
                <div className="pp-panel-note">
                  {showPanelTitle ? <h2>{panelTitle}</h2> : null}
                  {panelText && panelText !== paragraphs[0] ? <p>{panelText}</p> : null}
                </div>
              ) : null}
            </div>
          </section>
        ) : (
          <section className="pp-intro" aria-label="Policy overview">
            {introHeading ? <h2 className="pp-intro-heading">{introHeading}</h2> : null}
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        )}

        {hasList ? (
          <section className="pp-intro pp-details" aria-label="Cover details">
            {listTitle ? <h2>{listTitle}</h2> : null}
            {listIntro ? <p className="pp-list-intro">{listIntro}</p> : null}
            <ul className="pp-list">
              {items.map((item) => {
                if (typeof item === 'string') {
                  return <li key={item}>{item}</li>
                }
                const heading = item.label || item.title
                const detail = item.text || item.detail
                return (
                  <li key={heading}>
                    {heading ? <strong>{heading}</strong> : null}
                    {heading && detail ? ' ' : null}
                    {detail ? <span>{detail}</span> : null}
                  </li>
                )
              })}
            </ul>
          </section>
        ) : null}

        {children}

        <section className="pp-cta" aria-label="Contact us about this cover">
          <div className="pp-cta-copy">
            <h2>{formHref ? 'Ready to apply or need help?' : 'Need help with this cover?'}</h2>
            <p>
              {formHref
                ? 'Start with the application form, or speak with our team for advice and a quotation.'
                : 'Speak with our team for advice, a quotation, or help choosing the right option.'}
            </p>
          </div>
          <div className="pp-cta-actions">
            {formHref ? (
              <a
                href={formHref}
                target="_blank"
                rel="noopener noreferrer"
                className="pp-btn pp-btn-primary"
              >
                <FormIcon />
                <span>{formLabel}</span>
              </a>
            ) : null}
            {showClaimLink ? (
              <Link to="/report-claim" className="pp-btn pp-btn-secondary">
                <FormIcon />
                <span>Claim Form</span>
              </Link>
            ) : null}
            {mainPhone ? (
              <a
                className={`pp-btn ${formHref ? 'pp-btn-secondary' : 'pp-btn-primary'}`}
                href={mainPhone.tel}
              >
                <PhoneIcon />
                <span>Call {mainPhone.display}</span>
              </a>
            ) : null}
            <a className="pp-btn pp-btn-secondary" href={`mailto:${contact.requestsEmail}`}>
              <MailIcon />
              <span>Email {contact.requestsEmail}</span>
            </a>
          </div>
        </section>
      </div>
    </article>
  )
}

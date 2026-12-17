import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { branches, contact } from '../data/contact'
import { companyLinks as siteCompanyLinks } from '../data/navigation'

const logoImage = 'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776416275/logo_brgjho.jpg'

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" strokeLinejoin="round" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <path d="M7 3.8h2.8l1.2 3.1-1.8 1.1a11.6 11.6 0 0 0 5.8 5.8l1.1-1.8 3.1 1.2V18a1.6 1.6 0 0 1-1.6 1.6C8.8 19.6 4.4 15.2 4.4 6.4A2.6 2.6 0 0 1 7 3.8z" strokeLinejoin="round" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <rect x="3.2" y="5.2" width="17.6" height="13.6" rx="2" />
    <path d="M4.2 7.2 12 12.4l7.8-5.2" strokeLinejoin="round" />
  </svg>
)

const MINOR_WORDS = new Set(['and', 'of', 'a', 'the', 'to', 'in', 'on', 'for', '&'])

const titleCase = (text) =>
  text
    .split(' ')
    .map((word, index) => {
      if (index > 0 && MINOR_WORDS.has(word.toLowerCase())) return word.toLowerCase()
      return word.charAt(0).toUpperCase() + word.slice(1)
    })
    .join(' ')

const FooterLink = ({ href, children }) => {
  const goTop = () => {
    if (!href.includes('#')) window.scrollTo({ top: 0, behavior: 'instant' })
  }
  if (href.startsWith('/')) {
    return <Link to={href} onClick={goTop}>{children}</Link>
  }
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const location = useLocation()
  const nairobi = branches.find((branch) => branch.id === 'nairobi')
  const mombasa = branches.find((branch) => branch.id === 'mombasa')

  const insuranceLinks = [
    { href: '/general-insurance#motor-insurance', label: 'Motor Insurance' },
    { href: '/general-insurance#bonds', label: 'Bonds' },
    { href: '/professional-indemnity', label: 'Professional Indemnity' },
    { href: '/domestic-package', label: 'Domestic Package' },
    { href: '/group-life', label: 'Group Life Assurance' },
    { href: '/individual-last-expense', label: 'Individual Last Expense' },
  ]

  const serviceLinks = [
    { href: '/report-claim', label: 'Report a Claim' },
    { href: '/get-a-quote', label: 'Get a Quote' },
    { href: '/service-providers#roadside-assistance', label: 'Roadside Assistance' },
    { href: '/service-providers', label: 'Service Providers' },
    { href: '/forms', label: 'Forms and Downloads' },
  ]

  const companyLinks = [
    ...siteCompanyLinks.slice(0, 1),
    { href: '/team', label: 'Our Team' },
    ...siteCompanyLinks.slice(1),
    { href: '/data-privacy', label: 'Data Privacy' },
  ]

  const socialLinks = [
    {
      href: 'https://www.instagram.com/themonarchinsurancecompany?igsh=c3ZkZ2puZHU2cXo2',
      label: 'Instagram',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    },
    {
      href: 'https://www.facebook.com/share/1C4rt2eRH6/',
      label: 'Facebook',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      href: 'https://x.com/MonarchIns',
      label: 'X',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    {
      href: 'https://www.linkedin.com/company/the-monarch-insuranc/',
      label: 'LinkedIn',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    {
      href: 'https://www.tiktok.com/@_themonarchinsurance',
      label: 'TikTok',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
        </svg>
      )
    }
  ]

  const generalInsurancePaths = new Set([
    '/contractors-plant-machinery',
    '/machinery-breakdown',
    '/electronic-equipment',
    '/consequential-loss',
    '/contractors-all-risks',
    '/industrial',
    '/group-personal-accident',
    '/fire-and-perils',
    '/domestic-package',
    '/golfers-insurance',
    '/goods-in-transit',
    '/surety-undertaking',
    '/burglary',
    '/institutional-fleet',
    '/motor-vehicle',
    '/motor-cycle',
    '/work-injury',
    '/marine-cargo',
    '/marine-hull',
    '/public-liability',
    '/professional-indemnity',
    '/carriers',
    '/tender',
    '/immigration-security',
    '/performance',
    '/customs',
    '/commercial-vehicle',
    '/chauffeur-driven-psv',
    '/general-cartage',
    '/comesa-yellow-card',
    '/personal-accident',
    '/valuables-all-risks',
    '/erection-all-risks',
  ])

  const lifeInsuranceFallbackPaths = new Set(['/individual-last-expense'])

  const showGeneralInsuranceBackLink = generalInsurancePaths.has(location.pathname)
  const showLifeInsuranceFallbackBackLink = lifeInsuranceFallbackPaths.has(location.pathname)

  return (
    <>
      {showGeneralInsuranceBackLink && (
        <div className="general-products-prefooter-nav">
          <div className="container">
            <Link
              to="/general-insurance"
              className="general-products-prefooter-link"
              onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
            >
              Back to General Insurance Products
            </Link>
          </div>
        </div>
      )}
      {showLifeInsuranceFallbackBackLink && (
        <div className="general-products-prefooter-nav">
          <div className="container">
            <Link
              to="/life-insurance"
              className="general-products-prefooter-link"
              onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
            >
              Back to Life Insurance Products
            </Link>
          </div>
        </div>
      )}
      <footer className="footer">
        <div className="container ft">
        <div className="ft-grid">
          <div className="ft-brand">
            <div className="ft-lockup">
              <img src={logoImage} alt="" className="ft-logo" width="64" height="64" />
              <div>
                <p className="ft-name">The Monarch Insurance</p>
                <p className="ft-tag">A friend for life.</p>
              </div>
            </div>
            <p className="ft-blurb">General and Life insurance for families and businesses in Kenya.</p>
            <div className="ft-actions">
              <Link className="ft-btn ft-btn-gold" to="/get-a-quote" onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}>Get a Quote</Link>
              <Link className="ft-btn ft-btn-line" to="/report-claim" onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}>Report a Claim</Link>
            </div>
          </div>

          <nav className="ft-col" aria-label="Insurance">
            <h2>Insurance</h2>
            <ul>
              {insuranceLinks.map((item) => (
                <li key={item.href}><FooterLink href={item.href}>{titleCase(item.label)}</FooterLink></li>
              ))}
            </ul>
          </nav>

          <nav className="ft-col" aria-label="Services">
            <h2>Services</h2>
            <ul>
              {serviceLinks.map((item) => (
                <li key={item.label}><FooterLink href={item.href}>{titleCase(item.label)}</FooterLink></li>
              ))}
            </ul>
            <a
              className="ft-portal-btn"
              href={contact.agentPortal}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Agent Portal</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </nav>

          <nav className="ft-col" aria-label="Help">
            <h2>Help</h2>
            <ul>
              {companyLinks.map((item) => (
                <li key={item.href}><FooterLink href={item.href}>{titleCase(item.label)}</FooterLink></li>
              ))}
              <li><FooterLink href="/cookie-policy">Cookie Policy</FooterLink></li>
            </ul>
          </nav>

          <div className="ft-reach">
            <ul className="ft-contact">
              <li>
                <span className="ft-contact-icon"><PinIcon /></span>
                <span>
                  <strong>Head office</strong>
                  {nairobi.addressLines.filter((line) => line !== 'Nairobi').join(', ')}, Nairobi
                </span>
              </li>
              <li>
                <span className="ft-contact-icon"><PinIcon /></span>
                <span>{mombasa.addressLines[0]}, Mombasa</span>
              </li>
              <li>
                <span className="ft-contact-icon"><PhoneIcon /></span>
                <a href={nairobi.phones[0].tel}>{nairobi.phones[0].display}</a>
              </li>
              <li>
                <span className="ft-contact-icon"><MailIcon /></span>
                <a className="ft-contact-email" href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            </ul>
            <div className="ft-socials" aria-label="Social media">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} The Monarch Insurance Company. All rights reserved.</p>
        </div>
        </div>
      </footer>
    </>
  )
}

export default Footer

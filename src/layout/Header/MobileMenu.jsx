import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { contact, headOffice } from '../../data/contact'
import { agentPortalLabel, companyLinks, isCurrentPath, mainNav, sectionIsCurrent } from '../../data/navigation'
import { ArrowIcon, ChevronIcon, CloseIcon, MailIcon, PhoneIcon } from './Icons'
import Logo from './Logo'

const phone = headOffice.phones.find((entry) => entry.main) || headOffice.phones[0]

const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function MobileMenu({ open, onClose, pathname, hash, panelRef }) {
  const current = mainNav.find((section) => sectionIsCurrent(section, pathname))
  const [expanded, setExpanded] = useState(current?.id || null)

  useEffect(() => {
    if (open) setExpanded(current?.id || null)
  }, [open, current?.id])

  useEffect(() => {
    if (!open) return undefined
    const root = panelRef.current
    if (!root) return undefined

    const items = () => [...root.querySelectorAll(focusableSelector)]
    const frame = window.requestAnimationFrame(() => {
      root.querySelector('[aria-label="Close menu"]')?.focus()
    })

    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const list = items()
      if (!list.length) return
      const first = list[0]
      const last = list[list.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, panelRef])

  return (
    <div
      className={`mobile-menu${open ? ' is-open' : ''}`}
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={open ? undefined : true}
    >
      <div className="mobile-menu-bar">
        <Logo />
        <button type="button" className="menu-button" aria-label="Close menu" onClick={onClose}>
          <CloseIcon />
        </button>
      </div>
      <div className="mobile-menu-body">
        <div className="mobile-actions">
          <a className="header-btn header-btn-quote" href={contact.quotationPortal} target="_blank" rel="noopener noreferrer">
            Get a quote
          </a>
          <Link className="header-btn header-btn-claim" to={contact.claimsRoute} onClick={onClose}>
            Report a claim
          </Link>
        </div>

        <div className="mobile-sections">
          {mainNav.map((section) => {
            const expandedSection = expanded === section.id
            return (
              <div key={section.id} className={`mobile-section${expandedSection ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="mobile-section-button"
                  aria-expanded={expandedSection}
                  onClick={() => setExpanded(expandedSection ? null : section.id)}
                >
                  <span>{section.label}</span>
                  <ChevronIcon />
                </button>
                {expandedSection && (
                  <div className="mobile-section-panel">
                    {section.links.map((item) => {
                      const currentLink = isCurrentPath(item.href, pathname, hash)
                      return (
                        <Link
                          key={item.href}
                          to={item.href}
                          className={`mobile-link${item.strong ? ' is-strong' : ''}`}
                          aria-current={currentLink ? 'page' : undefined}
                          onClick={onClose}
                        >
                          {item.label}
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <nav className="mobile-company" aria-label="Company">
          {companyLinks.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="mobile-company-link"
              aria-current={isCurrentPath(item.href, pathname, hash) ? 'page' : undefined}
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a className="mobile-portal" href={contact.agentPortal} target="_blank" rel="noopener noreferrer">
          <span>{agentPortalLabel}</span>
          <ArrowIcon />
        </a>

        <div className="mobile-reach">
          <a href={phone.tel}>
            <PhoneIcon />
            <span>{phone.display}</span>
          </a>
          <a href={`mailto:${contact.email}`}>
            <MailIcon />
            <span>{contact.email}</span>
          </a>
        </div>
      </div>
    </div>
  )
}
